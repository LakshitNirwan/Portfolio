// Public same-floor sample from STRIDE map_data/sjt-0.json, source commit ac4eaca641e212b092bb54314cdd66bd4c08b646.
// This limited graph illustrates the algorithm and is not live or exhaustive campus navigation.
export type DemoNode = { id: string; label: string; x: number; y: number; neighbors: string[] };
export const demoNodes: DemoNode[] = [
  {
    "id": "sjt_entrance_G",
    "label": "SJT Main Entrance",
    "x": 50,
    "y": 95,
    "neighbors": [
      "sjt_atrium_G"
    ]
  },
  {
    "id": "sjt_atrium_G",
    "label": "Ground Atrium",
    "x": 50,
    "y": 50,
    "neighbors": [
      "sjt_entrance_G",
      "sjt_corr_N_G",
      "sjt_corr_S_G",
      "sjt_corr_E_G"
    ]
  },
  {
    "id": "sjt_corr_N_G",
    "label": "North Corridor",
    "x": 50,
    "y": 20,
    "neighbors": [
      "sjt_atrium_G",
      "G13"
    ]
  },
  {
    "id": "sjt_corr_S_G",
    "label": "South Corridor",
    "x": 50,
    "y": 80,
    "neighbors": [
      "sjt_atrium_G",
      "G01",
      "G14"
    ]
  },
  {
    "id": "sjt_corr_E_G",
    "label": "East Corridor",
    "x": 80,
    "y": 50,
    "neighbors": [
      "sjt_atrium_G",
      "G16"
    ]
  },
  {
    "id": "G13",
    "label": "Arasan Canteen",
    "x": 50,
    "y": 10,
    "neighbors": [
      "sjt_corr_N_G"
    ]
  },
  {
    "id": "G01",
    "label": "G01 Classroom",
    "x": 40,
    "y": 75,
    "neighbors": [
      "sjt_corr_S_G"
    ]
  },
  {
    "id": "G14",
    "label": "G14 Classroom",
    "x": 60,
    "y": 75,
    "neighbors": [
      "sjt_corr_S_G"
    ]
  },
  {
    "id": "G16",
    "label": "G16 Classroom",
    "x": 75,
    "y": 60,
    "neighbors": [
      "sjt_corr_E_G"
    ]
  }
];

export function shortestPath(nodes: DemoNode[], start: string, end: string): string[] {
  const byId = new Map(nodes.map(node => [node.id, node]));
  if (!byId.has(start) || !byId.has(end)) return [];
  const distances = new Map(nodes.map(node => [node.id, Infinity]));
  const previous = new Map<string, string>();
  const unvisited = new Set(byId.keys());
  distances.set(start, 0);
  while (unvisited.size) {
    const currentId = [...unvisited].reduce((best, id) =>
      distances.get(id)! < distances.get(best)! ? id : best);
    const distance = distances.get(currentId)!;
    if (!Number.isFinite(distance) || currentId === end) break;
    unvisited.delete(currentId);
    const current = byId.get(currentId)!;
    for (const nextId of current.neighbors) {
      const next = byId.get(nextId);
      if (!next || !unvisited.has(nextId)) continue;
      const candidate = distance + Math.hypot(current.x - next.x, current.y - next.y);
      if (candidate < distances.get(nextId)!) {
        distances.set(nextId, candidate);
        previous.set(nextId, currentId);
      }
    }
  }
  if (!Number.isFinite(distances.get(end))) return [];
  const path = [end];
  while (path[0] !== start) {
    const prev = previous.get(path[0]);
    if (!prev) return [];
    path.unshift(prev);
  }
  return path;
}
