import { useMemo } from 'react';

/**
 * FloatingNodes — Subtle intelligent nodes that drift slowly in the background.
 * Represents "People → Data → AI Analysis" concept.
 * Nodes are purely decorative and never block interaction.
 */

type FloatingNodesProps = {
  count?: number;
  accent?: string;
};

type Node = {
  id: number;
  left: string;
  top: string;
  size: number;
  delay: number;
  duration: number;
  opacity: number;
};

export default function FloatingNodes({ count = 5, accent = '#3b82f6' }: FloatingNodesProps) {
  const nodes = useMemo<Node[]>(() => {
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      top: `${5 + Math.random() * 85}%`,
      size: 3 + Math.random() * 5,
      delay: Math.random() * 4,
      duration: 6 + Math.random() * 6,
      opacity: 0.15 + Math.random() * 0.25,
    }));
  }, [count]);

  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {nodes.map((node) => (
        <div
          key={node.id}
          className="absolute rounded-full animate-node-pulse"
          style={{
            left: node.left,
            top: node.top,
            width: node.size,
            height: node.size,
            background: accent,
            opacity: node.opacity,
            animationDelay: `${node.delay}s`,
            animationDuration: `${node.duration}s`,
            boxShadow: `0 0 ${node.size * 3}px ${accent}66`,
          }}
        />
      ))}
    </div>
  );
}