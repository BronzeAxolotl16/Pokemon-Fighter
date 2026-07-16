import { useState, useEffect, useCallback } from 'react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { stages, type Stage } from './stages';

type Props = {
  onSelect: (stage: Stage) => void;
  onBack: () => void;
};

const regions = ['Kanto', 'Johto', 'Hoenn', 'Sinnoh', 'Unova'];

export function StageSelect({ onSelect, onBack }: Props) {
  const [cursor, setCursor] = useState(0);
  const [regionFilter, setRegionFilter] = useState<string | null>(null);

  const filtered = regionFilter ? stages.filter((s) => s.region === regionFilter) : stages;
  const selected = filtered[cursor] ?? filtered[0];

  const confirmStage = useCallback(() => {
    if (selected) onSelect(selected);
  }, [selected, onSelect]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        setCursor((c) => Math.min(c + 1, filtered.length - 1));
      } else if (e.key === 'ArrowLeft') {
        setCursor((c) => Math.max(c - 1, 0));
      } else if (e.key === 'ArrowDown') {
        setCursor((c) => Math.min(c + 5, filtered.length - 1));
      } else if (e.key === 'ArrowUp') {
        setCursor((c) => Math.max(c - 5, 0));
      } else if (e.key === 'Enter') {
        confirmStage();
      } else if (e.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [filtered.length, confirmStage, onBack]);

  // Keep cursor in bounds when filter changes
  useEffect(() => {
    setCursor(0);
  }, [regionFilter]);

  return (
    <div className="flex flex-col min-h-screen p-6 text-white">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="outline"
          onClick={onBack}
          className="bg-slate-800/50 border-slate-700 hover:bg-slate-700"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back
        </Button>
        <h1 className="text-4xl font-bold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
          SELECT STAGE
        </h1>
        <div className="text-slate-400 text-sm">
          Arrow keys to browse · Enter to confirm
        </div>
      </div>

      {/* Region filter */}
      <div className="flex gap-2 justify-center mb-6 flex-wrap">
        <button
          onClick={() => setRegionFilter(null)}
          className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
            regionFilter === null
              ? 'bg-yellow-500 border-yellow-400 text-black'
              : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
          }`}
        >
          All ({stages.length})
        </button>
        {regions.map((r) => (
          <button
            key={r}
            onClick={() => setRegionFilter(r)}
            className={`px-4 py-1.5 rounded-full text-sm font-semibold border transition-all ${
              regionFilter === r
                ? 'bg-yellow-500 border-yellow-400 text-black'
                : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      {/* Selected stage preview */}
      {selected && (
        <Card
          className="mx-auto mb-6 p-6 border-2 border-yellow-500/60 w-full max-w-2xl"
          style={{
            background: `linear-gradient(135deg, ${selected.bgFrom}, ${selected.bgVia}, ${selected.bgTo})`,
          }}
        >
          <div className="flex items-center gap-4">
            <div className="text-7xl drop-shadow-lg">{selected.icon}</div>
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-white/60 mb-1">
                {selected.region}
              </div>
              <h2 className="text-3xl font-black text-white drop-shadow">{selected.name}</h2>
              <p className="text-white/80 mt-1 italic">"{selected.tagline}"</p>
            </div>
            <div className="ml-auto">
              <Button
                size="lg"
                onClick={confirmStage}
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-black text-lg px-8 py-4"
              >
                Fight Here!
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Stage grid */}
      <div className="overflow-y-auto flex-1 pr-1 scrollbar-thin scrollbar-thumb-slate-600 scrollbar-track-slate-800/40 rounded-lg" style={{ maxHeight: '420px' }}>
        <div className="grid grid-cols-5 gap-2">
          {filtered.map((stage, i) => {
            const isSelected = i === cursor;
            return (
              <button
                key={stage.id}
                onClick={() => {
                  setCursor(i);
                }}
                onDoubleClick={confirmStage}
                className={`relative rounded-lg p-3 text-left transition-all duration-150 border-2 ${
                  isSelected
                    ? 'border-yellow-400 scale-105 shadow-lg shadow-yellow-500/30'
                    : 'border-slate-700 hover:border-slate-500'
                }`}
                style={{
                  background: `linear-gradient(135deg, ${stage.bgFrom}cc, ${stage.bgVia}cc)`,
                }}
              >
                {isSelected && (
                  <div className="absolute inset-0 rounded-lg bg-yellow-400/10 pointer-events-none" />
                )}
                <div className="text-2xl mb-1">{stage.icon}</div>
                <div className="text-xs font-bold text-white leading-tight">{stage.name}</div>
                <div className="text-xs text-white/50 mt-0.5">{stage.region}</div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="text-center text-slate-500 text-xs mt-4">
        Double-click or press Enter to select · {filtered.length} stages
      </p>
    </div>
  );
}