import { useState } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, ArrowRight, Sword } from 'lucide-react';

type StoryStage = {
  id: number;
  title: string;
  description: string;
  opponent: string;
  unlocked: boolean;
  completed: boolean;
};

type Props = {
  onBackToMenu: () => void;
};

export function StoryMode({ onBackToMenu }: Props) {
  const [currentStage, setCurrentStage] = useState(0);
  const [stages, setStages] = useState<StoryStage[]>([
    {
      id: 1,
      title: 'The Beginning',
      description: 'A mysterious tournament has begun. Trainers from all regions gather to prove their worth. Your first challenge awaits...',
      opponent: 'Pikachu',
      unlocked: true,
      completed: false,
    },
    {
      id: 2,
      title: 'Trial by Fire',
      description: 'The heat rises as you face a powerful fire-type master. Can you withstand the flames?',
      opponent: 'Charizard',
      unlocked: false,
      completed: false,
    },
    {
      id: 3,
      title: 'Torrential Challenge',
      description: 'A water-type expert blocks your path. Navigate the tides to victory!',
      opponent: 'Blastoise',
      unlocked: false,
      completed: false,
    },
    {
      id: 4,
      title: 'Nature\'s Fury',
      description: 'The grass-type guardian stands in your way. Prove your strength!',
      opponent: 'Venusaur',
      unlocked: false,
      completed: false,
    },
    {
      id: 5,
      title: 'The Ultimate Test',
      description: 'Face the legendary psychic Pokemon in the final battle. Only the strongest will prevail!',
      opponent: 'Mewtwo',
      unlocked: false,
      completed: false,
    },
  ]);

  const handleStageComplete = () => {
    setStages((prev) =>
      prev.map((stage, index) => {
        if (index === currentStage) {
          return { ...stage, completed: true };
        }
        if (index === currentStage + 1) {
          return { ...stage, unlocked: true };
        }
        return stage;
      })
    );
    if (currentStage < stages.length - 1) {
      setCurrentStage(currentStage + 1);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8">
      <div className="max-w-6xl w-full">
        <div className="flex items-center justify-between mb-8">
          <Button
            variant="outline"
            onClick={onBackToMenu}
            className="bg-slate-800/50 border-slate-700 hover:bg-slate-700"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Menu
          </Button>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
            STORY MODE
          </h1>
          <div className="w-32"></div>
        </div>

        <div className="mb-8">
          <Card className="bg-slate-800/70 border-slate-700 p-8">
            <div className="text-center mb-6">
              <h2 className="text-3xl font-bold text-white mb-2">
                Chapter {stages[currentStage].id}
              </h2>
              <h3 className="text-2xl text-blue-400 mb-4">
                {stages[currentStage].title}
              </h3>
              <p className="text-lg text-slate-300 max-w-2xl mx-auto">
                {stages[currentStage].description}
              </p>
            </div>

            <div className="flex items-center justify-center gap-8 my-8">
              <div className="text-center">
                <div className="text-6xl mb-4">👤</div>
                <p className="text-white font-bold">You</p>
              </div>

              <div className="text-4xl text-red-500">
                <Sword className="w-12 h-12" />
              </div>

              <div className="text-center">
                <div className="text-6xl mb-4">
                  {stages[currentStage].opponent === 'Pikachu' && '⚡'}
                  {stages[currentStage].opponent === 'Charizard' && '🔥'}
                  {stages[currentStage].opponent === 'Blastoise' && '💧'}
                  {stages[currentStage].opponent === 'Venusaur' && '🌿'}
                  {stages[currentStage].opponent === 'Mewtwo' && '🧠'}
                </div>
                <p className="text-white font-bold">{stages[currentStage].opponent}</p>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <Button
                size="lg"
                disabled={!stages[currentStage].unlocked}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold text-xl px-12"
                onClick={handleStageComplete}
              >
                {stages[currentStage].completed ? 'Completed ✓' : 'Start Battle'}
              </Button>
            </div>
          </Card>
        </div>

        {/* Stage Progress */}
        <div className="grid grid-cols-5 gap-4">
          {stages.map((stage, index) => (
            <Card
              key={stage.id}
              className={`p-4 cursor-pointer transition-all ${
                stage.completed
                  ? 'bg-green-900/50 border-green-500'
                  : stage.unlocked
                  ? 'bg-slate-800/50 border-blue-500'
                  : 'bg-slate-900/30 border-slate-800 opacity-50'
              } ${index === currentStage ? 'ring-2 ring-yellow-400' : ''}`}
              onClick={() => stage.unlocked && setCurrentStage(index)}
            >
              <div className="text-center">
                <div className="text-3xl mb-2">
                  {stage.completed ? '✓' : stage.unlocked ? '🔓' : '🔒'}
                </div>
                <p className="text-sm text-white font-bold mb-1">
                  Chapter {stage.id}
                </p>
                <p className="text-xs text-slate-400">{stage.title}</p>
              </div>
            </Card>
          ))}
        </div>

        {/* Story Progress */}
        <div className="mt-8 text-center">
          <Card className="bg-slate-800/50 border-slate-700 p-4 inline-block">
            <p className="text-white">
              Progress: {stages.filter((s) => s.completed).length} / {stages.length} Chapters Completed
            </p>
          </Card>
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            disabled={currentStage === 0}
            onClick={() => setCurrentStage(Math.max(0, currentStage - 1))}
            className="bg-slate-800 border-slate-600"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Previous Chapter
          </Button>
          <Button
            variant="outline"
            disabled={currentStage === stages.length - 1 || !stages[currentStage + 1]?.unlocked}
            onClick={() => setCurrentStage(Math.min(stages.length - 1, currentStage + 1))}
            className="bg-slate-800 border-slate-600"
          >
            Next Chapter
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
