import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, Zap, Flame, Droplet, Leaf } from 'lucide-react';
import type { Pokemon } from './PokemonFighter';

const pokemonRoster: Pokemon[] = [
  {
    id: 'pikachu',
    name: 'Pikachu',
    type: 'Electric',
    color: 'from-yellow-400 to-yellow-600',
    sprite: '⚡',
    moves: [
      { name: 'Thunder Shock', damage: 15, knockback: 20, type: 'normal' },
      { name: 'Quick Attack', damage: 10, knockback: 15, type: 'normal' },
      { name: 'Thunderbolt', damage: 25, knockback: 35, type: 'special' },
      { name: 'Thunder', damage: 40, knockback: 50, type: 'ultimate' },
    ],
  },
  {
    id: 'charizard',
    name: 'Charizard',
    type: 'Fire',
    color: 'from-red-500 to-orange-600',
    sprite: '🔥',
    moves: [
      { name: 'Ember', damage: 12, knockback: 18, type: 'normal' },
      { name: 'Wing Attack', damage: 18, knockback: 25, type: 'normal' },
      { name: 'Flamethrower', damage: 28, knockback: 40, type: 'special' },
      { name: 'Fire Blast', damage: 45, knockback: 55, type: 'ultimate' },
    ],
  },
  {
    id: 'blastoise',
    name: 'Blastoise',
    type: 'Water',
    color: 'from-blue-400 to-blue-700',
    sprite: '💧',
    moves: [
      { name: 'Water Gun', damage: 14, knockback: 20, type: 'normal' },
      { name: 'Skull Bash', damage: 16, knockback: 22, type: 'normal' },
      { name: 'Hydro Pump', damage: 30, knockback: 42, type: 'special' },
      { name: 'Surf', damage: 38, knockback: 48, type: 'ultimate' },
    ],
  },
  {
    id: 'venusaur',
    name: 'Venusaur',
    type: 'Grass',
    color: 'from-green-400 to-green-700',
    sprite: '🌿',
    moves: [
      { name: 'Vine Whip', damage: 13, knockback: 19, type: 'normal' },
      { name: 'Razor Leaf', damage: 15, knockback: 21, type: 'normal' },
      { name: 'Solar Beam', damage: 32, knockback: 44, type: 'special' },
      { name: 'Frenzy Plant', damage: 42, knockback: 52, type: 'ultimate' },
    ],
  },
  {
    id: 'mewtwo',
    name: 'Mewtwo',
    type: 'Psychic',
    color: 'from-purple-400 to-purple-700',
    sprite: '🧠',
    moves: [
      { name: 'Confusion', damage: 14, knockback: 20, type: 'normal' },
      { name: 'Shadow Ball', damage: 17, knockback: 24, type: 'normal' },
      { name: 'Psychic', damage: 30, knockback: 40, type: 'special' },
      { name: 'Psystrike', damage: 50, knockback: 60, type: 'ultimate' },
    ],
  },
  {
    id: 'lucario',
    name: 'Lucario',
    type: 'Fighting',
    color: 'from-blue-600 to-gray-700',
    sprite: '🥊',
    moves: [
      { name: 'Force Palm', damage: 16, knockback: 22, type: 'normal' },
      { name: 'Metal Claw', damage: 14, knockback: 20, type: 'normal' },
      { name: 'Aura Sphere', damage: 28, knockback: 38, type: 'special' },
      { name: 'Close Combat', damage: 44, knockback: 54, type: 'ultimate' },
    ],
  },
  {
    id: 'greninja',
    name: 'Greninja',
    type: 'Water/Dark',
    color: 'from-blue-800 to-indigo-900',
    sprite: '🥷',
    moves: [
      { name: 'Water Shuriken', damage: 12, knockback: 18, type: 'normal' },
      { name: 'Shadow Sneak', damage: 15, knockback: 20, type: 'normal' },
      { name: 'Hydro Cannon', damage: 26, knockback: 36, type: 'special' },
      { name: 'Water Pledge', damage: 40, knockback: 50, type: 'ultimate' },
    ],
  },
  {
    id: 'garchomp',
    name: 'Garchomp',
    type: 'Dragon/Ground',
    color: 'from-indigo-500 to-red-600',
    sprite: '🐉',
    moves: [
      { name: 'Dragon Claw', damage: 18, knockback: 25, type: 'normal' },
      { name: 'Earthquake', damage: 20, knockback: 28, type: 'normal' },
      { name: 'Dragon Rush', damage: 32, knockback: 42, type: 'special' },
      { name: 'Outrage', damage: 48, knockback: 58, type: 'ultimate' },
    ],
  },
  {
    id: 'eevee',
    name: 'Eevee',
    type: 'Normal',
    color: 'from-amber-300 to-amber-600',
    sprite: '🦊',
    moves: [
      { name: 'Tackle', damage: 11, knockback: 16, type: 'normal' },
      { name: 'Swift', damage: 13, knockback: 18, type: 'normal' },
      { name: 'Last Resort', damage: 24, knockback: 34, type: 'special' },
      { name: 'Extreme Evoboost', damage: 38, knockback: 48, type: 'ultimate' },
    ],
  },
  {
    id: 'zorua',
    name: 'Zorua',
    type: 'Dark',
    color: 'from-gray-700 to-red-800',
    sprite: '🦝',
    moves: [
      { name: 'Scratch', damage: 12, knockback: 17, type: 'normal' },
      { name: 'Feint Attack', damage: 14, knockback: 20, type: 'normal' },
      { name: 'Night Daze', damage: 27, knockback: 37, type: 'special' },
      { name: 'Dark Pulse', damage: 41, knockback: 51, type: 'ultimate' },
    ],
  },
  {
    id: 'buneary',
    name: 'Buneary',
    type: 'Normal',
    color: 'from-orange-200 to-orange-400',
    sprite: '🐰',
    moves: [
      { name: 'Pound', damage: 10, knockback: 15, type: 'normal' },
      { name: 'Bounce', damage: 16, knockback: 22, type: 'normal' },
      { name: 'Dizzy Punch', damage: 23, knockback: 33, type: 'special' },
      { name: 'Jump Kick', damage: 37, knockback: 47, type: 'ultimate' },
    ],
  },
  {
    id: 'snivy',
    name: 'Snivy',
    type: 'Grass',
    color: 'from-green-500 to-emerald-700',
    sprite: '🌱',
    moves: [
      { name: 'Vine Whip', damage: 12, knockback: 17, type: 'normal' },
      { name: 'Leaf Tornado', damage: 15, knockback: 21, type: 'normal' },
      { name: 'Leaf Storm', damage: 29, knockback: 39, type: 'special' },
      { name: 'Frenzy Plant', damage: 43, knockback: 53, type: 'ultimate' },
    ],
  },
  {
    id: 'jirachi',
    name: 'Jirachi',
    type: 'Steel/Psychic',
    color: 'from-yellow-300 to-cyan-400',
    sprite: '⭐',
    moves: [
      { name: 'Doom Desire', damage: 20, knockback: 28, type: 'normal' },
      { name: 'Swift', damage: 14, knockback: 20, type: 'normal' },
      { name: 'Psychic', damage: 31, knockback: 41, type: 'special' },
      { name: 'Meteor Mash', damage: 46, knockback: 56, type: 'ultimate' },
    ],
  },
  {
    id: 'sprigatito',
    name: 'Sprigatito',
    type: 'Grass',
    color: 'from-lime-400 to-green-600',
    sprite: '🌸',
    moves: [
      { name: 'Scratch', damage: 11, knockback: 16, type: 'normal' },
      { name: 'Leafage', damage: 13, knockback: 18, type: 'normal' },
      { name: 'Magical Leaf', damage: 25, knockback: 35, type: 'special' },
      { name: 'Flower Trick', damage: 39, knockback: 49, type: 'ultimate' },
    ],
  },
  {
    id: 'lopunny',
    name: 'Lopunny',
    type: 'Normal',
    color: 'from-pink-300 to-amber-400',
    sprite: '🐇',
    moves: [
      { name: 'Double Kick', damage: 14, knockback: 20, type: 'normal' },
      { name: 'Bounce', damage: 17, knockback: 24, type: 'normal' },
      { name: 'High Jump Kick', damage: 30, knockback: 40, type: 'special' },
      { name: 'Mega Kick', damage: 45, knockback: 55, type: 'ultimate' },
    ],
  },
  {
    id: 'gardevoir',
    name: 'Gardevoir',
    type: 'Psychic/Fairy',
    color: 'from-green-200 to-pink-400',
    sprite: '🔮',
    moves: [
      { name: 'Disarming Voice', damage: 13, knockback: 19, type: 'normal' },
      { name: 'Magical Leaf', damage: 15, knockback: 21, type: 'normal' },
      { name: 'Moonblast', damage: 32, knockback: 43, type: 'special' },
      { name: 'Hyper Voice', damage: 47, knockback: 57, type: 'ultimate' },
    ],
  },
  {
    id: 'sylveon',
    name: 'Sylveon',
    type: 'Fairy',
    color: 'from-pink-300 to-rose-500',
    sprite: '🎀',
    moves: [
      { name: 'Disarming Voice', damage: 12, knockback: 18, type: 'normal' },
      { name: 'Swift', damage: 14, knockback: 20, type: 'normal' },
      { name: 'Moonblast', damage: 29, knockback: 39, type: 'special' },
      { name: 'Hyper Voice', damage: 44, knockback: 54, type: 'ultimate' },
    ],
  },
  {
    id: 'pancham',
    name: 'Pancham',
    type: 'Fighting',
    color: 'from-slate-400 to-slate-700',
    sprite: '🐼',
    moves: [
      { name: 'Arm Thrust', damage: 13, knockback: 19, type: 'normal' },
      { name: 'Karate Chop', damage: 15, knockback: 21, type: 'normal' },
      { name: 'Crunch', damage: 26, knockback: 36, type: 'special' },
      { name: 'Hammer Arm', damage: 42, knockback: 52, type: 'ultimate' },
    ],
  },
  {
    id: 'vaporeon',
    name: 'Vaporeon',
    type: 'Water',
    color: 'from-cyan-400 to-blue-600',
    sprite: '💦',
    moves: [
      { name: 'Water Gun', damage: 13, knockback: 19, type: 'normal' },
      { name: 'Quick Attack', damage: 11, knockback: 16, type: 'normal' },
      { name: 'Hydro Pump', damage: 31, knockback: 42, type: 'special' },
      { name: 'Aqua Ring', damage: 43, knockback: 53, type: 'ultimate' },
    ],
  },
];

type Props = {
  onSelect: (player: Pokemon, opponent: Pokemon) => void;
  onBack: () => void;
};

export function CharacterSelect({ onSelect, onBack }: Props) {
  const [selectedPlayer, setSelectedPlayer] = useState<Pokemon | null>(null);
  const [selectedOpponent, setSelectedOpponent] = useState<Pokemon | null>(null);
  const [selectingFor, setSelectingFor] = useState<'player' | 'opponent'>('player');

  const handlePokemonClick = (pokemon: Pokemon) => {
    if (selectingFor === 'player') {
      setSelectedPlayer(pokemon);
      setSelectingFor('opponent');
    } else {
      setSelectedOpponent(pokemon);
    }
  };

  const handleConfirm = () => {
    if (selectedPlayer && selectedOpponent) {
      onSelect(selectedPlayer, selectedOpponent);
    }
  };

  // Add keyboard listener for Enter key
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && selectedPlayer && selectedOpponent) {
        handleConfirm();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [selectedPlayer, selectedOpponent]);

  const getTypeIcon = (type: string) => {
    if (type.includes('Electric')) return Zap;
    if (type.includes('Fire')) return Flame;
    if (type.includes('Water')) return Droplet;
    if (type.includes('Grass')) return Leaf;
    return Zap;
  };

  return (
    <div className="flex flex-col min-h-screen p-8">
      <div className="flex items-center justify-between mb-8">
        <Button
          variant="outline"
          onClick={onBack}
          className="bg-slate-800/50 border-slate-700 hover:bg-slate-700"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
          SELECT YOUR FIGHTER
        </h1>
        <div className="w-24"></div>
      </div>

      <div className="flex gap-4 mb-8 justify-center">
        <Card className="bg-slate-800/70 border-slate-700 p-6 w-80">
          <h3 className="text-xl font-bold text-center mb-4 text-blue-400">Player 1</h3>
          {selectedPlayer ? (
            <div className="text-center">
              <div className="text-6xl mb-4">{selectedPlayer.sprite}</div>
              <h4 className="text-2xl font-bold text-white">{selectedPlayer.name}</h4>
              <p className="text-slate-400">{selectedPlayer.type}</p>
            </div>
          ) : (
            <div className="text-center text-slate-500 py-8">
              Select your Pokemon
            </div>
          )}
        </Card>

        <div className="flex items-center">
          <div className="text-4xl font-bold text-slate-600">VS</div>
        </div>

        <Card className="bg-slate-800/70 border-slate-700 p-6 w-80">
          <h3 className="text-xl font-bold text-center mb-4 text-red-400">Opponent</h3>
          {selectedOpponent ? (
            <div className="text-center">
              <div className="text-6xl mb-4">{selectedOpponent.sprite}</div>
              <h4 className="text-2xl font-bold text-white">{selectedOpponent.name}</h4>
              <p className="text-slate-400">{selectedOpponent.type}</p>
            </div>
          ) : (
            <div className="text-center text-slate-500 py-8">
              {selectedPlayer ? 'Select opponent' : 'Select player first'}
            </div>
          )}
        </Card>
      </div>

      <div className="text-center mb-6">
        <p className="text-lg text-slate-300">
          {selectingFor === 'player' ? '👆 Choose Player 1' : '👆 Choose Opponent'}
        </p>
        {selectedPlayer && selectedOpponent && (
          <p className="text-sm text-blue-400 mt-2">
            Press ENTER or click the button to continue
          </p>
        )}
      </div>

      <div className="text-center mb-2 text-slate-500 text-sm">
        {pokemonRoster.length} fighters available — scroll to see all
      </div>

      <div className="overflow-y-auto max-h-[420px] pr-2 mb-8 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800/40 rounded-lg">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {pokemonRoster.map((pokemon) => {
          const TypeIcon = getTypeIcon(pokemon.type);
          const isSelected = selectedPlayer?.id === pokemon.id || selectedOpponent?.id === pokemon.id;
          const isPlayerSelection = selectedPlayer?.id === pokemon.id;
          
          return (
            <Card
              key={pokemon.id}
              className={`cursor-pointer transition-all duration-300 hover:scale-105 ${
                isSelected
                  ? isPlayerSelection
                    ? 'bg-blue-600/30 border-blue-400 ring-2 ring-blue-400'
                    : 'bg-red-600/30 border-red-400 ring-2 ring-red-400'
                  : 'bg-slate-800/50 border-slate-700 hover:border-blue-500'
              }`}
              onClick={() => handlePokemonClick(pokemon)}
            >
              <div className="p-4 text-center">
                <div className="text-5xl mb-3">{pokemon.sprite}</div>
                <h4 className="text-lg font-bold text-white mb-1">{pokemon.name}</h4>
                <div className="flex items-center justify-center gap-1 text-slate-400 text-sm">
                  <TypeIcon className="w-4 h-4" />
                  <span>{pokemon.type}</span>
                </div>
              </div>
            </Card>
          );
        })}
        </div>
      </div>

      {selectedPlayer && selectedOpponent && (
        <div className="text-center">
          <Button
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold text-xl px-12 py-6"
            onClick={handleConfirm}
          >
            START BATTLE!
          </Button>
        </div>
      )}
    </div>
  );
}