// The same weighted graph drives the drawing and the shortest-path calculation.
export const nodes = [
  [46, 182], [123, 58], [183, 148], [127, 294], [275, 45],
  [311, 206], [285, 316], [416, 90], [474, 188], [426, 306],
];

export const edges = [
  [1, 2, 4], [1, 3, 2], [1, 4, 6], [2, 3, 3], [2, 5, 5],
  [3, 4, 4], [3, 5, 6], [3, 6, 3], [4, 7, 2], [5, 6, 4],
  [5, 8, 2], [6, 7, 5], [6, 8, 4], [6, 9, 2], [6, 10, 6],
  [7, 10, 3], [8, 9, 3], [9, 10, 4],
];

export function shortestPath(target) {
  const distances = Array(nodes.length + 1).fill(Infinity);
  const previous = [];
  const pending = new Set(nodes.map((_, i) => i + 1));
  const visited = [];
  distances[1] = 0;

  while (pending.size) {
    const current = [...pending].reduce((a, b) => distances[a] <= distances[b] ? a : b);
    pending.delete(current);
    visited.push(current);
    if (current === target) break;

    for (const [a, b, weight] of edges) {
      const neighbor = a === current ? b : b === current ? a : null;
      if (!pending.has(neighbor)) continue;
      const candidate = distances[current] + weight;
      if (candidate < distances[neighbor]) {
        distances[neighbor] = candidate;
        previous[neighbor] = current;
      }
    }
  }

  const path = [];
  for (let node = target; node; node = previous[node]) path.unshift(node);
  return { path, distance: distances[target], visited };
}

const seeds = [[145, 175], [280, 110], [375, 197]];

export const sample = [[110, 108], [242, 271], [401, 126]].flatMap(([x, y], cluster) =>
  Array.from({ length: 36 }, (_, i) => {
    const angle = i * 2.4 + cluster;
    const radius = 12 + Math.sqrt(i) * 11;
    return [x + Math.cos(angle) * radius * 1.25, y + Math.sin(angle) * radius];
  })
);

function squaredDistance([x, y], [a, b]) {
  return (a - x) ** 2 + (b - y) ** 2;
}

export function clusterPoints(points) {
  const frames = [];
  let centers = seeds;
  for (let iteration = 0; iteration < 40; iteration++) {
    const groups = points.map(point => centers.reduce((closest, center, i) =>
      squaredDistance(point, center) < squaredDistance(point, centers[closest]) ? i : closest, 0));
    frames.push({ centers, groups });
    const updated = centers.map((center, i) => {
      const members = points.filter((_, j) => groups[j] === i);
      if (!members.length) return center;
      return [0, 1].map(axis => members.reduce((sum, point) => sum + point[axis], 0) / members.length);
    });
    if (updated.every((center, i) => squaredDistance(center, centers[i]) < 0.001)) break;
    centers = updated;
  }
  return frames;
}
