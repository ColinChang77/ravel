import { Position, type Edge, type Node } from '@xyflow/react';
import type { Note } from './data';

function sourceFamily(source: string) {
  if (/截圖|照片/.test(source)) return 'image';
  if (/網址|連結/.test(source)) return 'link';
  return 'text';
}

type Relationship = { id: string; source: Note; target: Note; tags: string[]; strength: number };

// Eight notes make a readable overview. Pair the most closely related notes first,
// with a deterministic maximum-weight matching rather than an arrival-order grid.
export function buildKnowledgeGraph(notes: Note[], selectedId: string, mobile = false, focusedId: string | null = null) {
  const storyIds = ['note-0', 'note-1', 'note-2', 'note-5', 'note-6', 'note-12', 'note-13', 'note-17'];
  const storyNotes = storyIds.flatMap(id => notes.filter(n => n.id === id));
  const priority=notes.filter(n=>!n.id.startsWith('note-')||n.id===selectedId);
  const graphNotes = [...priority,...storyNotes,...notes].filter((n,i,all)=>all.findIndex(x=>x.id===n.id)===i).slice(0,8);
  const relationships: Relationship[] = [];
  graphNotes.forEach((source, index) => {
    graphNotes.slice(index + 1).forEach(target => {
      const tags = source.tags.filter(tag => target.tags.includes(tag));
      if (!tags.length || sourceFamily(source.source) === sourceFamily(target.source)) return;
      relationships.push({ id: `cross-${source.id}-${target.id}`, source, target, tags, strength: tags.length });
    });
  });
  relationships.sort((a, b) => b.strength - a.strength || a.id.localeCompare(b.id));
  const relationBetween = (a: Note, b: Note) => relationships.find(r =>
    (r.source.id === a.id && r.target.id === b.id) || (r.source.id === b.id && r.target.id === a.id));
  function match(remaining: Note[]): { score: number; pairs: Note[][] } {
    if (remaining.length < 2) return { score: 0, pairs: remaining.length ? [remaining] : [] };
    let best = { score: -1, pairs: [] as Note[][] };
    for (let i = 1; i < remaining.length; i++) {
      const tail = match(remaining.filter((_, index) => index !== 0 && index !== i));
      const score = (relationBetween(remaining[0], remaining[i])?.strength ?? 0) + tail.score;
      if (score > best.score) best = { score, pairs: [[remaining[0], remaining[i]], ...tail.pairs] };
    }
    return best;
  }
  const pairs = match(graphNotes).pairs.sort((a, b) =>
    (b[1] ? relationBetween(b[0], b[1])?.strength ?? 0 : 0) -
    (a[1] ? relationBetween(a[0], a[1])?.strength ?? 0 : 0));
  const strongest = new Set(pairs.flatMap(pair => pair[1] ? [relationBetween(pair[0], pair[1])?.id] : []));
  const width = mobile ? 142 : 200;
  const height = mobile ? 100 : 84;
  const positions = mobile
    ? pairs.flatMap((pair, row) => pair.map((note, col) => ({ note, x: col * 188, y: 140 + row * 148 })))
    : pairs.flatMap((pair, group) => pair.map((note, col) => ({ note,
      x: [[300, 550], [800, 800], [550, 300], [50, 50]][group][col],
      y: [[0, 0], [130, 300], [430, 430], [300, 130]][group][col],
    })));
  const nodes: Node[] = [{
    id: 'topic', type: 'concept', position: mobile ? { x: 87, y: 0 } : { x: 425, y: 215 },
    data: { label: Array.from(new Set(graphNotes.flatMap(n=>n.tags))).slice(0,3).join('・') || '尚無共同標籤', source: '主題', hub: true },
    style: { width: mobile ? 156 : 200, height: 76 },
  }, ...positions.map(({ note, x, y }) => ({
    id: note.id, type: 'concept', position: { x, y },
    data: { label: note.title, source: note.source, selected: selectedId === note.id, focused: focusedId === note.id },
    style: { width, height },
  }))];
  function connect(id: string, source: string, target: string, cross = false): Edge {
    const a = nodes.find(n => n.id === source)!;
    const b = nodes.find(n => n.id === target)!;
    const dx = b.position.x + Number(b.style!.width) / 2 - a.position.x - Number(a.style!.width) / 2;
    const dy = b.position.y + Number(b.style!.height) / 2 - a.position.y - Number(a.style!.height) / 2;
    const horizontal = Math.abs(dx) > Math.abs(dy);
    const from = horizontal ? (dx > 0 ? Position.Right : Position.Left) : (dy > 0 ? Position.Bottom : Position.Top);
    const to = horizontal ? (dx > 0 ? Position.Left : Position.Right) : (dy > 0 ? Position.Top : Position.Bottom);
    return { id, source, target, sourceHandle: `${from}-source`, targetHandle: `${to}-target`,
      type: 'concept', zIndex: cross ? 1 : 0,
      style: { stroke: cross ? '#28624d' : '#bdcec2', strokeWidth: cross ? 2.2 : 1.3 },
    };
  }
  // On a phone, the quiet topic backbone follows the reading order down the page.
  const edges: Edge[] = pairs.map((pair, i) => connect(`topic-${i}`,
    mobile && i > 0 ? pairs[i - 1][0].id : 'topic', pair[0].id));
  relationships.forEach(relation => {
    const focused = relation.source.id === focusedId || relation.target.id === focusedId;

    edges.push({ ...connect(relation.id, relation.source.id, relation.target.id, true),
      data: {cross:true,strongest:strongest.has(relation.id)},
      hidden: !strongest.has(relation.id) && !focused,
      ariaLabel: `${relation.source.title}與${relation.target.title}的跨來源關聯：${relation.tags.join('、')}`,
      style: { stroke: '#28624d', strokeWidth: focused ? 2.8 : 2.2, strokeDasharray: strongest.has(relation.id) ? undefined : '5 4' },
    });
  });
  return { graphNotes, nodes, edges, relationships, strongestCount: relationships.filter(r => strongest.has(r.id)).length };
}
