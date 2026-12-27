import React, { useEffect, useMemo, useState } from 'react';
import { nodes, edges, shortestPath, sample, clusterPoints } from './algorithms';
import './AlgorithmLab.css';

function Graph({ result, target, select, step }) {
  const { path, visited } = result;
  const done = step >= visited.length;
  return (
    <div className="plot graph">
      <svg viewBox="0 0 520 360" aria-hidden="true">
        {edges.map(([a, b, weight]) => {
          const [x1, y1] = nodes[a - 1];
          const [x2, y2] = nodes[b - 1];
          const active = done && path.includes(a) && path.includes(b)
            && Math.abs(path.indexOf(a) - path.indexOf(b)) === 1;
          const reverse = path.indexOf(a) > path.indexOf(b);
          return (
            <g key={a + '-' + b} className={active ? 'active-edge' : ''}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} />
              {active && <line className="signal" pathLength="100"
                x1={reverse ? x2 : x1} y1={reverse ? y2 : y1}
                x2={reverse ? x1 : x2} y2={reverse ? y1 : y2}
                style={{ animationDelay: Math.min(path.indexOf(a), path.indexOf(b)) * 0.45 + 's' }} />}
              <text x={(x1 + x2) / 2} y={(y1 + y2) / 2} dy=".34em">{weight}</text>
            </g>
          );
        })}
      </svg>
      {nodes.map(([x, y], i) => {
        const node = i + 1;
        const active = done ? path.includes(node) : visited.slice(0, step).includes(node);
        return (
          <button key={node} className={active ? 'active-node' : ''}
            style={{ left: x / 5.2 + '%', top: y / 3.6 + '%' }}
            aria-label={node === 1 ? 'Start node 1' : 'Find path to node ' + node}
            title={node === 1 ? 'Start node' : 'Find path to ' + node}
            disabled={node === 1} aria-pressed={target === node}
            onClick={() => select(node)}>
            {node}
          </button>
        );
      })}
    </div>
  );
}

function Clusters({ points, frame, add }) {
  return (
    <button className="plot clusters" aria-label="Add a sample point to the clustering plot"
      onClick={event => {
        const rect = event.currentTarget.getBoundingClientRect();
        const x = event.detail ? (event.clientX - rect.left) / rect.width : Math.random();
        const y = event.detail ? (event.clientY - rect.top) / rect.height : Math.random();
        add([20 + x * 480, 20 + y * 320]);
      }}>
      <svg viewBox="0 0 520 360" aria-hidden="true">
        {points.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="5" className={'group-' + frame.groups[i]} />
        ))}
        {frame.centers.map(([x, y], i) => (
          <g key={i} className={'center group-' + i} style={{ transform: 'translate(' + x + 'px, ' + y + 'px)' }}>
            <circle r="15" />
            <path d="M-7 0H7M0 -7V7" />
          </g>
        ))}
      </svg>
    </button>
  );
}

export default function AlgorithmLab() {
  const [mode, setMode] = useState('graph');
  const [target, setTarget] = useState(9);
  const [points, setPoints] = useState(sample);
  const result = useMemo(() => shortestPath(target), [target]);
  const frames = useMemo(() => clusterPoints(points), [points]);
  const graph = mode === 'graph';
  const last = graph ? result.visited.length : frames.length - 1;
  const [step, setStep] = useState(null);
  const running = step !== null && step < last;

  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => setStep(step + 1), graph ? 190 : 480);
    return () => clearTimeout(timer);
  }, [graph, step, running]);

  function run() {
    setStep(window.matchMedia('(prefers-reduced-motion: reduce)').matches ? null : 0);
  }

  return (
    <div className="lab" role="group" aria-label="Algorithm playground">
      <div className="lab-bar">
        <button aria-pressed={graph} onClick={() => { setMode('graph'); setStep(null); }}>
          Dijkstra
        </button>
        <button aria-pressed={!graph} onClick={() => { setMode('clusters'); setStep(null); }}>
          K-means
        </button>
        <button className="run" onClick={run} disabled={running}>
          <span aria-hidden="true" /> {running ? 'Running' : 'Run'}
        </button>
      </div>
      {graph ? (
        <Graph result={result} step={step ?? last} target={target} select={node => { setTarget(node); run(); }} />
      ) : (
        <Clusters points={points} frame={frames[running ? step : last]}
          add={point => { setPoints([...points, point]); run(); }} />
      )}
      <div className="lab-output">
        <span aria-live="polite">
          {running ? (graph ? 'Searching…' : 'Clustering…') : graph
            ? <><b>{result.path.join(' → ')}</b> <span>Cost {result.distance}</span></>
            : <><b>3 clusters</b> <span>{points.length} points</span></>}
        </span>
        {graph ? <span>Pick a destination</span> : (
          points === sample ? <span>Click to add a point</span> : (
            <button onClick={() => { setPoints(sample); setStep(null); }}>Reset points</button>
          )
        )}
      </div>
    </div>
  );
}
