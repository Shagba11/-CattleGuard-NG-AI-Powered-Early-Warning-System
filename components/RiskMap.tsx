import React, { useState } from 'react';
import { NIGERIA_NORTH_STATES } from '../constants';
import { StateData, RiskLevel } from '../types';

interface RiskMapProps {
  onStateSelect: (state: StateData) => void;
  selectedStateId: string | null;
}

const getFillColor = (risk: number) => {
  // Color scale from Green (Safe) to Red (Critical)
  if (risk < 0.3) return '#22c55e'; // Green-500
  if (risk < 0.5) return '#eab308'; // Yellow-500
  if (risk < 0.75) return '#f97316'; // Orange-500
  return '#ef4444'; // Red-500
};

export const RiskMap: React.FC<RiskMapProps> = ({ onStateSelect, selectedStateId }) => {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    setTooltipPos({ x: e.clientX, y: e.clientY });
  };

  const hoveredStateData = hoveredState 
    ? NIGERIA_NORTH_STATES.find(s => s.id === hoveredState) 
    : null;

  return (
    <div className="w-full bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-gray-100 dark:border-slate-700 p-4 relative overflow-hidden transition-colors">
      <div className="absolute top-4 left-4 z-10 pointer-events-none">
        <h3 className="text-lg font-bold text-gray-800 dark:text-gray-100">Northern Nigeria Risk Heatmap</h3>
        <p className="text-xs text-gray-500 dark:text-gray-400">Live Inference • Updated 06:00 WAT</p>
      </div>
      
      <div className="absolute bottom-4 right-4 z-10 bg-white/90 dark:bg-slate-900/90 p-2 rounded shadow text-xs dark:text-gray-300 backdrop-blur-sm border border-transparent dark:border-slate-700">
        <div className="flex items-center gap-2 mb-1">
          <span className="w-3 h-3 rounded-full bg-red-500"></span> Critical (&gt;0.75)
        </div>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-3 h-3 rounded-full bg-orange-500"></span> High (0.5-0.75)
        </div>
        <div className="flex items-center gap-2 mb-1">
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span> Moderate (0.3-0.5)
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-500"></span> Low (&lt;0.3)
        </div>
      </div>

      <svg 
        viewBox="0 0 400 160" 
        className="w-full h-auto drop-shadow-lg"
        style={{ maxHeight: '500px' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => { setHoveredState(null); setTooltipPos(null); }}
      >
        {NIGERIA_NORTH_STATES.map((state) => {
          const isSelected = selectedStateId === state.id;
          const isHovered = hoveredState === state.id;
          
          return (
            <g 
              key={state.id}
              onClick={() => onStateSelect(state)}
              onMouseEnter={() => setHoveredState(state.id)}
              onMouseLeave={() => setHoveredState(null)}
              className="cursor-pointer transition-all duration-300"
            >
              <path
                d={state.coordinates}
                fill={getFillColor(state.currentRisk)}
                stroke={isSelected ? '#1f2937' : '#ffffff'}
                strokeWidth={isSelected ? 1.5 : 0.5}
                className={`transition-opacity duration-300 ${hoveredState && !isHovered && !isSelected ? 'opacity-50' : 'opacity-100'}`}
              />
            </g>
          );
        })}
        
        {/* Render Labels on top */}
        {NIGERIA_NORTH_STATES.map((state) => {
           // Simple hardcoded centroid approximation
           const bbox = { x: 0, y: 0 }; 
           if(state.id === 'sokoto') { bbox.x = 45; bbox.y = 50; }
           else if(state.id === 'kebbi') { bbox.x = 40; bbox.y = 80; }
           else if(state.id === 'zamfara') { bbox.x = 85; bbox.y = 50; }
           else if(state.id === 'katsina') { bbox.x = 125; bbox.y = 45; }
           else if(state.id === 'kano') { bbox.x = 165; bbox.y = 45; }
           else if(state.id === 'jigawa') { bbox.x = 195; bbox.y = 45; }
           else if(state.id === 'kaduna') { bbox.x = 135; bbox.y = 90; }
           else if(state.id === 'bauchi') { bbox.x = 220; bbox.y = 70; }
           else if(state.id === 'gombe') { bbox.x = 270; bbox.y = 75; }
           else if(state.id === 'plateau') { bbox.x = 205; bbox.y = 120; }
           else if(state.id === 'borno') { bbox.x = 325; bbox.y = 50; }
           else if(state.id === 'adamawa') { bbox.x = 315; bbox.y = 110; }

           return (
             <text
               key={`label-${state.id}`}
               x={bbox.x}
               y={bbox.y}
               fontSize="4"
               fill="#1f2937"
               fontWeight="bold"
               textAnchor="middle"
               className="pointer-events-none select-none uppercase tracking-wider mix-blend-multiply dark:mix-blend-normal dark:fill-white/90"
               style={{ textShadow: '0px 1px 2px rgba(255,255,255,0.8)' }}
             >
               {state.name}
             </text>
           )
        })}
      </svg>

      {/* Tooltip */}
      {hoveredStateData && tooltipPos && (
        <div 
          className="fixed pointer-events-none bg-slate-900/95 dark:bg-black/90 backdrop-blur text-white p-3 rounded-lg shadow-xl border border-slate-700 z-50 min-w-[180px]"
          style={{ 
            left: tooltipPos.x + 16, 
            top: tooltipPos.y + 16,
            transform: 'translate(0, 0)'
          }}
        >
          <div className="font-bold text-sm border-b border-slate-700 pb-2 mb-2 flex justify-between items-center">
            {hoveredStateData.name}
            <span className="text-[10px] bg-slate-800 px-1.5 py-0.5 rounded text-slate-400 border border-slate-700">ID: {hoveredStateData.id.substring(0,3).toUpperCase()}</span>
          </div>
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Risk Level</span>
              <span className="font-semibold px-1.5 py-0.5 rounded text-[10px] uppercase shadow-sm" 
                    style={{ 
                      backgroundColor: getFillColor(hoveredStateData.currentRisk),
                      color: hoveredStateData.currentRisk > 0.5 ? '#fff' : '#000'
                    }}>
                {hoveredStateData.riskLevel}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-400">Disease</span>
              <span className="font-medium text-slate-100">{hoveredStateData.dominantDisease}</span>
            </div>
             <div className="flex justify-between items-center">
              <span className="text-slate-400">Confidence</span>
              <span className="font-mono text-slate-100">{(hoveredStateData.currentRisk * 100).toFixed(1)}%</span>
            </div>
            
            <div className="mt-2 pt-2 border-t border-slate-700 space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-[10px] flex items-center gap-1">
                  <i className="fa-solid fa-cow text-[9px]"></i> Cattle Pop.
                </span>
                <span className="font-mono text-[10px] text-slate-300">{hoveredStateData.cattlePopulation.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-500 text-[10px] flex items-center gap-1">
                   <i className="fa-solid fa-calendar-day text-[9px]"></i> Updated
                </span>
                <span className="font-mono text-[10px] text-slate-300">{hoveredStateData.lastUpdated}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};