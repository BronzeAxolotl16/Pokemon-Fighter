import { Button } from './ui/button';
import { Card } from './ui/card';
import { Swords, Clock, Gamepad2, BookOpen, Target } from 'lucide-react';
import type { GameMode, GameState } from './PokemonFighter';

type GameModeOption = {
  id: GameMode;
  name: string;
  description: string;
  icon: typeof Swords;
  defaultState: GameState;
};

const gameModes: GameModeOption[] = [
  {
    id: 'stock',
    name: 'Stock Battle',
    description: 'Fight with limited lives. Last one standing wins!',
    icon: Swords,
    defaultState: { mode: 'stock', stockCount: 3 },
  },
  {
    id: 'time',
    name: 'Time Battle',
    description: 'Battle for points within the time limit!',
    icon: Clock,
    defaultState: { mode: 'time', timeLimit: 180 },
  },
  {
    id: 'freeplay',
    name: 'Free Play',
    description: 'Practice your moves with no restrictions!',
    icon: Gamepad2,
    defaultState: { mode: 'freeplay' },
  },
  {
    id: 'story',
    name: 'Story Mode',
    description: 'Embark on an epic Pokemon fighting journey!',
    icon: BookOpen,
    defaultState: { mode: 'story' },
  },
  {
    id: 'training',
    name: 'Training Mode',
    description: 'Perfect your combos and techniques!',
    icon: Target,
    defaultState: { mode: 'training' },
  },
];

type Props = {
  onSelectMode: (mode: GameMode, state: GameState) => void;
};

export function GameModeSelect({ onSelectMode }: Props) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 relative overflow-hidden">
      {/* Animated background effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-6xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-7xl font-bold mb-4 bg-gradient-to-r from-yellow-400 via-red-500 to-blue-500 bg-clip-text text-transparent">
            POKEMON FIGHTER
          </h1>
          <p className="text-xl text-slate-300">
            Choose Your Battle Mode
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gameModes.map((mode) => {
            const Icon = mode.icon;
            return (
              <Card
                key={mode.id}
                className="bg-slate-800/50 border-slate-700 hover:border-blue-500 transition-all duration-300 cursor-pointer group hover:scale-105 hover:bg-slate-800/70 backdrop-blur-sm"
                onClick={() => onSelectMode(mode.id, mode.defaultState)}
              >
                <div className="p-6 flex flex-col items-center text-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{mode.name}</h3>
                  <p className="text-slate-400 text-sm">{mode.description}</p>
                  <Button 
                    className="w-full bg-blue-600 hover:bg-blue-700"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectMode(mode.id, mode.defaultState);
                    }}
                  >
                    Select
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
