import { useState } from 'react';
import { CharacterSelect } from './CharacterSelect';
import { GameModeSelect } from './GameModeSelect';
import { FightingArena } from './FightingArena';
import { StageSelect } from './StageSelect';
import { StoryMode } from './StoryMode';
import type { Stage } from './stages';

export type Pokemon = {
  id: string;
  name: string;
  type: string;
  color: string;
  sprite: string;
  moves: Move[];
};

export type Move = {
  name: string;
  damage: number;
  knockback: number;
  type: 'normal' | 'special' | 'ultimate';
};

export type GameMode = 'stock' | 'time' | 'freeplay' | 'story' | 'training';

export type GameState = {
  mode: GameMode;
  timeLimit?: number;
  stockCount?: number;
};

type Screen = 'mode' | 'select' | 'stage' | 'game' | 'story';

export function PokemonFighter() {
  const [screen, setScreen] = useState<Screen>('mode');
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [selectedPokemon, setSelectedPokemon] = useState<Pokemon | null>(null);
  const [opponentPokemon, setOpponentPokemon] = useState<Pokemon | null>(null);
  const [selectedStage, setSelectedStage] = useState<Stage | null>(null);

  const handleModeSelect = (mode: GameMode, state: GameState) => {
    setGameState(state);
    if (mode === 'story') {
      setScreen('story');
    } else {
      setScreen('select');
    }
  };

  const handleCharacterSelect = (player: Pokemon, opponent: Pokemon) => {
    setSelectedPokemon(player);
    setOpponentPokemon(opponent);
    setScreen('stage');
  };

  const handleStageSelect = (stage: Stage) => {
    setSelectedStage(stage);
    setScreen('game');
  };

  const handleBackToMenu = () => {
    setScreen('mode');
    setSelectedPokemon(null);
    setOpponentPokemon(null);
    setGameState(null);
    setSelectedStage(null);
  };

  return (
    <div className="w-full h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      {screen === 'mode' && (
        <GameModeSelect onSelectMode={handleModeSelect} />
      )}

      {screen === 'select' && (
        <CharacterSelect
          onSelect={handleCharacterSelect}
          onBack={handleBackToMenu}
        />
      )}

      {screen === 'stage' && (
        <StageSelect
          onSelect={handleStageSelect}
          onBack={() => setScreen('select')}
        />
      )}

      {screen === 'game' && selectedPokemon && opponentPokemon && gameState && selectedStage && (
        <FightingArena
          player={selectedPokemon}
          opponent={opponentPokemon}
          gameState={gameState}
          stage={selectedStage}
          onBackToMenu={handleBackToMenu}
        />
      )}

      {screen === 'story' && (
        <StoryMode onBackToMenu={handleBackToMenu} />
      )}
    </div>
  );
}
