import { MarkerType, Position, type Edge, type Node } from '@xyflow/react';
import type { Note } from './data';

// Only different source families can form a cross-source concept link.
function sourceFamily(source: string) {
  if (/截圖|照片/.test(source)) return 'image';
  if (/網址|連結/.test(source)) return 'link';
  return 'text';
}

export function buildKnowledgeGraph(notes: Note[], selectedId: string, mobile = false) {
  // Keep Monday's screenshot and Wednesday's Threads note visible after imports.
  const storyNotes = ['note-0', 'note-1'].flatMap(id => notes.filter(n => n.id === id));
  const graphNotes = [...storyNotes, ...notes.filter(n => !storyNotes.includes(n))].slice(0, 7);
  const nodes: Node[] = [{
    id: 'topic', position: mobile ? { x: 20, y: 0 } : { x: 325, y: 195 },
    sourcePosition: Position.Right, targetPosition: Position.Left,
    data: { label: 'ETF・投資理財' },
    style: { background: '#28624d', color: '#fff', fontWeight: 700, width: 180 },
  }, ...graphNotes.map((note, index) => ({
    id: note.id,
    position: mobile ? { x: 20, y: 120 + index * 120 } : { x: [20, 650, 330, 20, 650, 180, 490][index], y: [20, 30, 0, 210, 230, 390, 400][index] },
    sourcePosition: Position.Right, targetPosition: Position.Left,
    data: { label: note.title },
    style: { width: 195, background: selectedId === note.id ? '#d9e9dc' : '#fff', border: '1px solid #b9d0c4', borderRadius: 8, padding: 15, color: '#244b3c' },
  }))];
  const relationships: { id: string; source: Note; target: Note; tags: string[] }[] = [];
  const edges: Edge[] = graphNotes.map(note => ({
    id: `topic-${note.id}`, source: 'topic', target: note.id, type: 'straight',
    style: { stroke: '#c1d1c5' },
  }));
  graphNotes.forEach((source, index) => {
    graphNotes.slice(index + 1).forEach(target => {
      const shared = source.tags.filter(tag => target.tags.includes(tag));
      if (!shared.length || sourceFamily(source.source) === sourceFamily(target.source)) return;
      relationships.push({ id: `cross-${source.id}-${target.id}`, source, target, tags: shared });
      edges.push({
        id: `cross-${source.id}-${target.id}`, source: source.id, target: target.id,
        type: mobile ? 'smoothstep' : 'straight',
        ariaLabel: `${source.title}與${target.title}的跨來源關聯：${shared.join('、')}`,
        markerEnd: { type: MarkerType.ArrowClosed, color: '#28624d' },
        style: { stroke: '#28624d', strokeWidth: 2 },
      });
    });
  });
  return { graphNotes, nodes, edges, relationships };
}
