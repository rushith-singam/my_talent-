import { useMemo } from 'react';

/**
 * DataFlow — Subtle connection lines with traveling light signals.
 * Represents "Talent → Intelligence → Matching" concept.
 * Lines are extremely subtle and never block interaction.
 */

type DataFlowProps = {
  accent?: string;
};

type FlowLine = {
  id: number;
  x1: string;
  y1: string;
  x2: string;
  y2: string;
  delay: number;
  duration: number;
  opacity: number;
};

export default function DataFlow({ accent = '#3b82f6' }: DataFlowProps) {
  const lines = useMemo<FlowLine[]>(() => {
    // Create 3 subtle connection lines
    return [
      {
        id: 0,
        x1: '10%',
        y1: '20%',
        x2: '45%',
        y2: '35%',
        delay: 0,
        duration: 3.5,
        opacity: 0.12,
      },
      {
        id: 1,
        x1: '55%',
        y1: '60%',
        x2: '90%',
        y2: '45%',
        delay: 1.2,
        duration: 4,
        opacity: 0.10,
      },
      {
        id: 2,
        x1: '20%',
        y1: '70%',
        x2: '70%',
        y2: '80%',
        delay: 2.4,
        duration: 3.8,
        opacity: 0.08,
      },
    ];
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {lines.map((line) => (
          <g key={line.id}>
            {/* Connection line */}
            <line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke={accent}
              strokeOpacity={line.opacity}
              strokeWidth="0.15"
              strokeDasharray="1 2"
              className="animate-data-flow"
              style={{ animationDelay: `${line.delay}s`, animationDuration: `${line.duration}s` }}
            />
            {/* Traveling signal */}
            <circle r="0.6" fill={accent} fillOpacity="0.5">
              <animateMotion
                dur={`${line.duration}s`}
                begin={`${line.delay}s`}
                repeatCount="indefinite"
                path={`M ${line.x1} ${line.y1} L ${line.x2} ${line.y2}`}
              />
            </circle>
          </g>
        ))}
      </svg>
    </div>
  );
}