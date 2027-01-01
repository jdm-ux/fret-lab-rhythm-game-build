import { analyze, stretch } from './analyze.js';
onmessage = ({ data: { job, args } }) => {
  const progress = (p) => postMessage({ progress: p });
  try {
    if (job === 'analyze') postMessage({ done: analyze(args.x, args.sr, { progress, bpmHint: args.bpmHint }) });
    else { const out = stretch(args.channels, args.speed, progress); postMessage({ done: out }, out.map((c) => c.buffer)); }
  } catch (e) { postMessage({ error: e.message }); }
};
