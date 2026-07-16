import { useState, useEffect, useRef, useCallback, useReducer } from 'react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Card } from './ui/card';
import { ArrowLeft, Pause, Play, RotateCcw } from 'lucide-react';
import type { Pokemon, GameState } from './PokemonFighter';
import type { Stage } from './stages';

// ─── Types ────────────────────────────────────────────────────────────────────

type Fighter = {
  pokemon: Pokemon;
  health: number;
  damage: number;
  x: number;
  y: number;
  velocityX: number;
  velocityY: number;
  stocks: number;
  score: number;
  isJumping: boolean;
  facingRight: boolean;
  isKOd: boolean;
};

type Props = {
  player: Pokemon;
  opponent: Pokemon;
  gameState: GameState;
  stage: Stage;
  onBackToMenu: () => void;
};

// ─── Constants ────────────────────────────────────────────────────────────────

const GRAVITY = 0.8;
const JUMP_POWER = -16;
const MOVE_SPEED = 5;
const GROUND_Y = 490;
const ARENA_W = 1000;
const PLAT_H = 18;

// Attack cooldowns in ms per move slot
const ATTACK_COOLDOWNS = [350, 500, 900, 1500];

// ─── Helper ───────────────────────────────────────────────────────────────────

function makeFighter(pokemon: Pokemon, x: number, stocks: number, facingRight: boolean): Fighter {
  return {
    pokemon,
    health: 100,
    damage: 0,
    x,
    y: GROUND_Y,
    velocityX: 0,
    velocityY: 0,
    stocks,
    score: 0,
    isJumping: false,
    facingRight,
    isKOd: false,
  };
}

function respawn(f: Fighter, x: number, facingRight: boolean): Fighter {
  return {
    ...f,
    health: 100,
    damage: 0,
    x,
    y: GROUND_Y,
    velocityX: 0,
    velocityY: 0,
    isJumping: false,
    facingRight,
    isKOd: false,
  };
}

// ─── Component ────────────────────────────────────────────────────────────────

export function FightingArena({ player, opponent, gameState, stage, onBackToMenu }: Props) {
  const platforms = stage.platforms.map((p) => ({ ...p, height: PLAT_H }));

  // Ref-based mutable game state (avoids stale closures in rAF loop)
  const pRef = useRef<Fighter>(makeFighter(player, 220, gameState.stockCount ?? 3, true));
  const oRef = useRef<Fighter>(makeFighter(opponent, 780, gameState.stockCount ?? 3, false));
  const pausedRef = useRef(false);
  const gameOverRef = useRef(false);
  const timeRef = useRef(gameState.timeLimit ?? 0);
  const afRef = useRef<number>(0);

  // Keys held down
  const keys = useRef<Set<string>>(new Set());
  // Attack "just pressed" flags (cleared after processing one frame)
  const attackJustPressed = useRef([false, false, false, false]);
  // Per-move cooldown flags
  const attackOnCd = useRef([false, false, false, false]);

  // React state only for rendering
  const [, forceRender] = useReducer((x: number) => x + 1, 0);
  const [paused, setPausedState] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState<'player' | 'opponent' | null>(null);
  const [timeLeft, setTimeLeft] = useState(gameState.timeLimit ?? 0);
  const [koFlash, setKoFlash] = useState<'player' | 'opponent' | null>(null);

  // Countdown: 3 → 2 → 1 → 'Fight!' → null
  const [countdown, setCountdown] = useState<number | 'Fight!' | null>(3);

  // ── Countdown sequence ───────────────────────────────────────────────────────
  useEffect(() => {
    if (countdown === null) return;
    if (countdown === 'Fight!') {
      const t = setTimeout(() => setCountdown(null), 900);
      return () => clearTimeout(t);
    }
    const t = setTimeout(
      () => setCountdown((c) => (typeof c === 'number' && c > 1 ? c - 1 : 'Fight!')),
      1000
    );
    return () => clearTimeout(t);
  }, [countdown]);

  // ── Keyboard listeners ───────────────────────────────────────────────────────
  useEffect(() => {
    const attackKeys: Record<string, number> = { j: 0, k: 1, l: 2, u: 3 };

    const onDown = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      keys.current.add(k);

      // Attack keys: only fire once per press, respects cooldown
      if (k in attackKeys) {
        const slot = attackKeys[k];
        if (!attackOnCd.current[slot]) {
          attackJustPressed.current[slot] = true;
          attackOnCd.current[slot] = true;
          setTimeout(() => {
            attackOnCd.current[slot] = false;
          }, ATTACK_COOLDOWNS[slot]);
        }
      }

      // Prevent page scroll with game keys
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright', ' '].includes(k)) {
        e.preventDefault();
      }
    };

    const onUp = (e: KeyboardEvent) => {
      keys.current.delete(e.key.toLowerCase());
    };

    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, []);

  // ── Timer (time battle) ──────────────────────────────────────────────────────
  useEffect(() => {
    if (gameState.mode !== 'time' || countdown !== null) return;
    if (pausedRef.current || gameOverRef.current) return;

    const interval = setInterval(() => {
      timeRef.current -= 1;
      setTimeLeft(timeRef.current);

      if (timeRef.current <= 0) {
        clearInterval(interval);
        if (!gameOverRef.current) {
          gameOverRef.current = true;
          const p = pRef.current;
          const o = oRef.current;
          const w = p.score > o.score ? 'player' : o.score > p.score ? 'opponent' : 'player';
          setGameOver(true);
          setWinner(w);
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState.mode, countdown]);

  // ── Physics helpers ──────────────────────────────────────────────────────────
  const applyPlatformCollision = useCallback(
    (x: number, y: number, vy: number): { y: number; vy: number; onPlat: boolean } => {
      let fy = y;
      let fvy = vy;
      let onPlat = false;

      for (const plat of platforms) {
        if (
          x > plat.x - 40 &&
          x < plat.x + plat.width + 40 &&
          fy >= plat.y - 40 &&
          fy <= plat.y + 10 &&
          fvy >= 0
        ) {
          fy = plat.y;
          fvy = 0;
          onPlat = true;
          break;
        }
      }

      return { y: fy, vy: fvy, onPlat };
    },
    [platforms]
  );

  // Apply one move: if in range, deal damage + knockback
  const tryAttack = useCallback(
    (attacker: Fighter, defender: Fighter, slot: number): [Fighter, Fighter] => {
      const dist = Math.abs(attacker.x - defender.x);
      const yDiff = Math.abs(attacker.y - defender.y);
      if (dist > 90 || yDiff > 90) return [attacker, defender];

      const move = attacker.pokemon.moves[slot];
      if (!move) return [attacker, defender];

      const newDamage = defender.damage + move.damage;
      const newHealth = Math.max(0, defender.health - move.damage);
      const kbScale = 1 + defender.damage / 80;
      const kbX = (attacker.facingRight ? 1 : -1) * move.knockback * kbScale * 0.5;
      const kbY = -move.knockback * kbScale * 0.3;

      const newAttacker =
        newHealth <= 0 ? { ...attacker, score: attacker.score + 1 } : attacker;

      return [
        newAttacker,
        { ...defender, damage: newDamage, health: newHealth, velocityX: kbX, velocityY: kbY },
      ];
    },
    []
  );

  // Process one fighter frame of physics + input
  const stepFighter = useCallback(
    (f: Fighter, isPlayer: boolean): Fighter => {
      if (f.isKOd) return f;

      let { x, y, velocityX: vx, velocityY: vy, facingRight, isJumping } = f;

      if (isPlayer) {
        const moveLeft = keys.current.has('a') || keys.current.has('arrowleft');
        const moveRight = keys.current.has('d') || keys.current.has('arrowright');
        const jump = keys.current.has('w') || keys.current.has('arrowup') || keys.current.has(' ');

        if (moveLeft) { x -= MOVE_SPEED; facingRight = false; }
        if (moveRight) { x += MOVE_SPEED; facingRight = true; }
        if (jump && !isJumping) { vy = JUMP_POWER; }
      } else {
        // AI: move toward player
        const px = pRef.current.x;
        const dist = px - x;
        if (Math.abs(dist) > 80) {
          x += Math.sign(dist) * MOVE_SPEED * 0.65;
          facingRight = dist > 0;
        }
        if (Math.random() < 0.018 && !isJumping) {
          vy = JUMP_POWER;
        }
      }

      // Physics
      vy += GRAVITY;
      y += vy;
      x += vx;
      vx *= 0.85;

      // Ground
      if (y >= GROUND_Y) { y = GROUND_Y; vy = 0; }

      // Platforms
      const { y: py, vy: pvy, onPlat } = applyPlatformCollision(x, y, vy);
      y = py; vy = pvy;

      // Clamp horizontally (allow a little off-edge for drama)
      x = Math.max(20, Math.min(ARENA_W - 20, x));

      isJumping = y < GROUND_Y - 5 && !onPlat;

      return { ...f, x, y, velocityX: vx, velocityY: vy, facingRight, isJumping };
    },
    [applyPlatformCollision]
  );

  // ── Game loop ────────────────────────────────────────────────────────────────
  const gameLoop = useCallback(() => {
    if (pausedRef.current || gameOverRef.current) {
      afRef.current = requestAnimationFrame(gameLoop);
      return;
    }

    let p = { ...pRef.current };
    let o = { ...oRef.current };

    // Step physics
    p = stepFighter(p, true);
    o = stepFighter(o, false);

    // Player attacks (J/K/L/U)
    for (let slot = 0; slot < 4; slot++) {
      if (attackJustPressed.current[slot]) {
        attackJustPressed.current[slot] = false;
        [p, o] = tryAttack(p, o, slot);
      }
    }

    // AI attacks randomly when close
    if (!o.isKOd && Math.random() < 0.025 && Math.abs(o.x - p.x) < 90) {
      const slot = Math.floor(Math.random() * 3);
      [o, p] = tryAttack(o, p, slot);
    }

    // KO detection: health depleted
    const checkKO = (
      f: Fighter,
      isPlayer: boolean,
      other: Fighter
    ): [Fighter, Fighter, boolean] => {
      if (!f.isKOd && f.health <= 0) {
        const newStocks = f.stocks - 1;
        const otherWithScore = { ...other, score: other.score + 1 };

        if (newStocks <= 0) {
          // Game over — fully out of lives
          gameOverRef.current = true;
          setGameOver(true);
          setWinner(isPlayer ? 'opponent' : 'player');
          return [{ ...f, stocks: 0, isKOd: true }, otherWithScore, true];
        }

        // Still has lives — flash KO and respawn
        setKoFlash(isPlayer ? 'player' : 'opponent');
        setTimeout(() => setKoFlash(null), 800);

        const respawned = respawn(
          { ...f, stocks: newStocks },
          isPlayer ? 220 : 780,
          isPlayer
        );
        return [respawned, otherWithScore, false];
      }
      return [f, other, false];
    };

    let over = false;
    [p, o, over] = checkKO(p, true, o);
    if (!over) [o, p, over] = checkKO(o, false, p);

    // Story mode: treat like stock
    if (gameState.mode === 'story') {
      if (p.stocks <= 0 && !over) {
        gameOverRef.current = true;
        setGameOver(true);
        setWinner('opponent');
      }
    }

    pRef.current = p;
    oRef.current = o;

    forceRender();
    afRef.current = requestAnimationFrame(gameLoop);
  }, [stepFighter, tryAttack, gameState.mode]);

  // Start loop after countdown ends
  useEffect(() => {
    if (countdown !== null) return;
    afRef.current = requestAnimationFrame(gameLoop);
    return () => cancelAnimationFrame(afRef.current);
  }, [countdown, gameLoop]);

  // Pause sync
  const togglePause = () => {
    pausedRef.current = !pausedRef.current;
    setPausedState(pausedRef.current);
  };

  // ── Derived render state ─────────────────────────────────────────────────────
  const p = pRef.current;
  const o = oRef.current;

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    return `${m}:${(s % 60).toString().padStart(2, '0')}`;
  };

  const damageColor = (pct: number) => {
    if (pct < 50) return 'text-green-400';
    if (pct < 100) return 'text-yellow-400';
    if (pct < 150) return 'text-orange-400';
    return 'text-red-500 font-black';
  };

  // ── Render ───────────────────────────────────────────────────────────────────
  return (
    <div
      className="relative w-full overflow-hidden select-none"
      style={{
        height: '100vh',
        background: `linear-gradient(to bottom, ${stage.bgFrom}, ${stage.bgVia}, ${stage.bgTo})`,
      }}
    >
      {/* ── HUD ─────────────────────────────────────────────────────────────── */}
      <div className="absolute top-0 left-0 right-0 z-20 p-3">
        <div className="flex items-start gap-3 max-w-5xl mx-auto">
          {/* Player HUD */}
          <Card className="bg-slate-900/85 border-blue-500 p-3 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="text-3xl">{p.pokemon.sprite}</div>
              <div className="flex-1">
                <div className="flex justify-between items-baseline">
                  <span className="text-white font-bold text-sm">{p.pokemon.name}</span>
                  <span className={`text-lg font-black ${damageColor(p.damage)}`}>
                    {p.damage.toFixed(0)}%
                  </span>
                </div>
                <Progress value={p.health} className="h-2 bg-slate-700 mt-1" />
              </div>
            </div>
            {(gameState.mode === 'stock' || gameState.mode === 'story') && (
              <div className="flex gap-1 mt-1">
                {Array.from({ length: gameState.stockCount ?? 3 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-5 h-5 rounded-full ${i < p.stocks ? 'bg-blue-500' : 'bg-slate-700'}`}
                  />
                ))}
              </div>
            )}
            {gameState.mode === 'time' && (
              <p className="text-white text-xs">KOs: {p.score}</p>
            )}
          </Card>

          {/* Center */}
          <Card className="bg-slate-900/90 border-slate-700 p-3 min-w-[160px] text-center">
            {gameState.mode === 'time' && (
              <div
                className={`text-2xl font-black ${timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-white'}`}
              >
                {formatTime(timeLeft)}
              </div>
            )}
            {gameState.mode === 'stock' && (
              <div className="text-sm font-bold text-white">STOCK</div>
            )}
            {gameState.mode === 'freeplay' && (
              <div className="text-sm font-bold text-white">FREE PLAY</div>
            )}
            {gameState.mode === 'story' && (
              <div className="text-sm font-bold text-white">STORY</div>
            )}
            {gameState.mode === 'training' && (
              <div className="text-sm font-bold text-white">TRAINING</div>
            )}
            <div className="text-xs text-slate-400 mt-1">{stage.name}</div>
            <div className="flex gap-1 justify-center mt-2">
              <Button
                size="sm"
                variant="outline"
                onClick={togglePause}
                className="bg-slate-800 border-slate-600 h-7 px-2"
              >
                {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={onBackToMenu}
                className="bg-slate-800 border-slate-600 h-7 px-2"
              >
                <ArrowLeft className="w-3 h-3" />
              </Button>
            </div>
          </Card>

          {/* Opponent HUD */}
          <Card className="bg-slate-900/85 border-red-500 p-3 flex-1">
            <div className="flex items-center gap-2 mb-1">
              <div className="flex-1">
                <div className="flex justify-between items-baseline">
                  <span className={`text-lg font-black ${damageColor(o.damage)}`}>
                    {o.damage.toFixed(0)}%
                  </span>
                  <span className="text-white font-bold text-sm">{o.pokemon.name}</span>
                </div>
                <Progress value={o.health} className="h-2 bg-slate-700 mt-1" />
              </div>
              <div className="text-3xl">{o.pokemon.sprite}</div>
            </div>
            {(gameState.mode === 'stock' || gameState.mode === 'story') && (
              <div className="flex gap-1 justify-end mt-1">
                {Array.from({ length: gameState.stockCount ?? 3 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-5 h-5 rounded-full ${i < o.stocks ? 'bg-red-500' : 'bg-slate-700'}`}
                  />
                ))}
              </div>
            )}
            {gameState.mode === 'time' && (
              <p className="text-white text-xs text-right">KOs: {o.score}</p>
            )}
          </Card>
        </div>
      </div>

      {/* ── Stage / Ground ──────────────────────────────────────────────────── */}
      <div className="relative w-full h-full">
        {/* Ground */}
        <div
          className="absolute left-0 right-0 bottom-0"
          style={{
            top: `${GROUND_Y}px`,
            background: `linear-gradient(to bottom, ${stage.groundFrom}, ${stage.groundTo})`,
          }}
        />

        {/* Platforms */}
        {platforms.map((plat, i) => (
          <div
            key={i}
            className="absolute rounded-sm"
            style={{
              left: plat.x,
              top: plat.y,
              width: plat.width,
              height: plat.height,
              background: `linear-gradient(to bottom, ${stage.groundFrom}dd, ${stage.groundTo}cc)`,
              border: `2px solid ${stage.groundFrom}`,
              boxShadow: '0 4px 12px rgba(0,0,0,0.4)',
            }}
          />
        ))}

        {/* Player sprite */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: p.x,
            top: p.y,
            transform: `translate(-50%, -50%) scaleX(${p.facingRight ? 1 : -1})`,
            filter: koFlash === 'player' ? 'brightness(10) saturate(0)' : undefined,
            transition: koFlash === 'player' ? 'none' : undefined,
          }}
        >
          <div className="text-5xl drop-shadow-lg">{p.pokemon.sprite}</div>
          {/* Blue glow ring */}
          <div className="absolute inset-0 rounded-full bg-blue-400/20 blur-md -z-10 scale-150" />
        </div>

        {/* Opponent sprite */}
        <div
          className="absolute pointer-events-none"
          style={{
            left: o.x,
            top: o.y,
            transform: `translate(-50%, -50%) scaleX(${o.facingRight ? 1 : -1})`,
            filter: koFlash === 'opponent' ? 'brightness(10) saturate(0)' : undefined,
          }}
        >
          <div className="text-5xl drop-shadow-lg">{o.pokemon.sprite}</div>
          {/* Red glow ring */}
          <div className="absolute inset-0 rounded-full bg-red-400/20 blur-md -z-10 scale-150" />
        </div>

        {/* KO flash text */}
        {koFlash && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
            <div className="text-7xl font-black text-white drop-shadow-2xl animate-bounce">
              KO!
            </div>
          </div>
        )}
      </div>

      {/* ── Controls card ─────────────────────────────────────────────────── */}
      <Card className="absolute bottom-4 left-4 bg-slate-900/80 border-slate-700 p-3 text-xs text-white z-10">
        <p className="font-bold mb-1 text-yellow-400">Controls</p>
        <p>Move: WASD / Arrow Keys</p>
        <p>Jump: W / ↑ / Space</p>
        <p className="mt-1 text-slate-300">
          <span className="text-blue-300">J</span> {p.pokemon.moves[0]?.name}
          {' · '}
          <span className="text-green-300">K</span> {p.pokemon.moves[1]?.name}
        </p>
        <p className="text-slate-300">
          <span className="text-purple-300">L</span> {p.pokemon.moves[2]?.name}
          {' · '}
          <span className="text-red-300">U</span> {p.pokemon.moves[3]?.name}
        </p>
      </Card>

      {/* ── Countdown overlay ─────────────────────────────────────────────── */}
      {countdown !== null && (
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-40 pointer-events-none">
          <div
            key={String(countdown)}
            className="text-9xl font-black drop-shadow-2xl"
            style={{
              color: countdown === 'Fight!' ? '#facc15' : '#ffffff',
              animation: 'countPop 0.4s ease-out',
              textShadow:
                countdown === 'Fight!'
                  ? '0 0 60px #facc15, 0 0 20px #f59e0b'
                  : '0 0 40px rgba(255,255,255,0.8)',
            }}
          >
            {countdown}
          </div>
          <style>{`
            @keyframes countPop {
              0% { transform: scale(2.5); opacity: 0; }
              60% { transform: scale(0.9); opacity: 1; }
              100% { transform: scale(1); opacity: 1; }
            }
          `}</style>
        </div>
      )}

      {/* ── Game Over overlay ──────────────────────────────────────────────── */}
      {gameOver && (
        <div className="absolute inset-0 bg-black/75 flex items-center justify-center z-50">
          <Card className="bg-slate-900 border-slate-700 p-12 text-center">
            <div className="text-8xl mb-4">
              {winner === 'player' ? '🏆' : '💀'}
            </div>
            <h2
              className="text-5xl font-black mb-4"
              style={{
                background: winner === 'player'
                  ? 'linear-gradient(90deg,#facc15,#f97316)'
                  : 'linear-gradient(90deg,#ef4444,#7c3aed)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              {winner === 'player' ? 'VICTORY!' : 'DEFEAT!'}
            </h2>
            <p className="text-2xl text-white mb-2">
              {winner === 'player' ? p.pokemon.name : o.pokemon.name} wins!
            </p>
            {gameState.mode === 'time' && (
              <p className="text-slate-300 mb-4">
                {p.pokemon.name}: {p.score} KOs &nbsp;|&nbsp; {o.pokemon.name}: {o.score} KOs
              </p>
            )}
            <div className="flex gap-4 justify-center mt-6">
              <Button
                size="lg"
                onClick={() => window.location.reload()}
                className="bg-blue-600 hover:bg-blue-700 font-bold"
              >
                <RotateCcw className="mr-2 h-5 w-5" />
                Rematch
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={onBackToMenu}
                className="bg-slate-800 border-slate-600"
              >
                Main Menu
              </Button>
            </div>
          </Card>
        </div>
      )}

      {/* ── Pause overlay ─────────────────────────────────────────────────── */}
      {paused && !gameOver && (
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-40">
          <Card className="bg-slate-900 border-slate-700 p-8 text-center">
            <h2 className="text-4xl font-bold text-white mb-6">PAUSED</h2>
            <div className="flex gap-4 justify-center">
              <Button onClick={togglePause} className="bg-blue-600 hover:bg-blue-700">
                <Play className="mr-2 h-4 w-4" />
                Resume
              </Button>
              <Button
                variant="outline"
                onClick={onBackToMenu}
                className="bg-slate-800 border-slate-600"
              >
                Quit
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
