import { useState } from 'react';
import { states, getStateColor } from '../data/states';
import type { State, DatasetType } from '../types/dashboard';

interface MapSectionProps {
  selectedDataset: DatasetType;
  onStateClick: (state: State) => void;
  searchQuery: string;
}

export function MapSection({ selectedDataset, onStateClick, searchQuery }: MapSectionProps) {
  const [hoveredState, setHoveredState] = useState<string | null>(null);

  const filteredStates = states.filter((state) =>
    state.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    state.abbreviation.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const isHighlighted = (stateId: string) => {
    if (!searchQuery) return false;
    return filteredStates.some((s) => s.id === stateId);
  };

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-2xl p-8 border border-blue-200">
          <div className="flex justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="100%"
              height="100%"
              viewBox="0 0 99 161"
              style={{ maxWidth: '500px', maxHeight: '820px' }}
            >
              {/* Background - ocean/water */}
              <rect x="0" y="0" width="99" height="161" fill="#3b82f6" />

              {/* Atlantic Ocean label */}
              <text
                x="85"
                y="80"
                textAnchor="middle"
                className="pointer-events-none select-none"
                fill="#1e40af"
                style={{ 
                  fontFamily: 'Inter, system-ui, sans-serif', 
                  fontWeight: '600',
                  fontSize: '4px',
                  opacity: 0.7
                }}
              >
                ATLANTIC
              </text>
              <text
                x="85"
                y="85"
                textAnchor="middle"
                className="pointer-events-none select-none"
                fill="#1e40af"
                style={{ 
                  fontFamily: 'Inter, system-ui, sans-serif', 
                  fontWeight: '600',
                  fontSize: '4px',
                  opacity: 0.7
                }}
              >
                OCEAN
              </text>

              {/* State paths */}
              {states.map((state) => {
                const isHovered = hoveredState === state.id;
                const highlighted = isHighlighted(state.id);
                const fillColor = getStateColor(state, selectedDataset);

                return (
                  <g key={state.id}>
                    <path
                      d={state.path}
                      fill={fillColor}
                      stroke="#ffffff"
                      strokeWidth={isHovered ? 0.8 : 0.5}
                      className="cursor-pointer transition-all duration-200"
                      style={{
                        opacity: searchQuery && !highlighted ? 0.3 : 1,
                        filter: isHovered ? 'brightness(1.1) drop-shadow(0 1px 3px rgba(0,0,0,0.3))' : 'none',
                      }}
                      onMouseEnter={() => setHoveredState(state.id)}
                      onMouseLeave={() => setHoveredState(null)}
                      onClick={() => onStateClick(state)}
                    />
                    <text
                      x={state.centerX}
                      y={state.centerY}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      className="pointer-events-none select-none"
                      fill={isHovered ? '#ffffff' : '#1e293b'}
                      stroke={isHovered ? '#1e293b' : 'none'}
                      strokeWidth={isHovered ? '0.3' : '0'}
                      style={{ 
                        fontFamily: 'Inter, system-ui, sans-serif', 
                        fontWeight: '700',
                        fontSize: '6px'
                      }}
                    >
                      {state.abbreviation}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="mt-6 flex items-center justify-center gap-8">
            <DatasetLegend dataset={selectedDataset} />
          </div>
        </div>
      </div>
    </div>
  );
}

function DatasetLegend({ dataset }: { dataset: DatasetType }) {
  const legends: Record<DatasetType, { label: string; gradient: string[] }> = {
    income: {
      label: 'Median Income',
      gradient: ['$55K', '$65K', '$75K', '$85K+'],
    },
    education: {
      label: "Bachelor's Degree or Higher",
      gradient: ['30%', '35%', '42%', '48%+'],
    },
    healthcare: {
      label: 'Healthcare Access',
      gradient: ['90%', '93%', '95%', '98%'],
    },
    crime: {
      label: 'Safety (Lower Crime)',
      gradient: ['High', 'Med-High', 'Med-Low', 'Low'],
    },
    politics: {
      label: 'Political Lean',
      gradient: ['Republican', 'Swing', 'Democrat'],
    },
  };

  const legend = legends[dataset];

  if (dataset === 'politics') {
    return (
      <div className="flex items-center gap-4 flex-wrap justify-center">
        <span className="text-sm text-blue-800">{legend.label}:</span>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-[#ef4444]" />
          <span className="text-xs text-blue-700">Republican</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-[#a855f7]" />
          <span className="text-xs text-blue-700">Swing</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-[#3b82f6]" />
          <span className="text-xs text-blue-700">Democrat</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-4 flex-wrap justify-center">
      <span className="text-sm text-blue-800">{legend.label}:</span>
      <div className="flex items-center gap-2">
        {legend.gradient.map((label, index) => (
          <div key={index} className="flex flex-col items-center gap-1">
            <div
              className="w-8 h-8 rounded"
              style={{
                backgroundColor: ['#cbd5e1', '#94a3b8', '#0891b2', '#0e7490'][index],
              }}
            />
            <span className="text-xs text-blue-700">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
