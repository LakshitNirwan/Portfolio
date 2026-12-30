import { useState } from "react";
import { liveCaseFiles, type LiveCaseData } from "../data/liveCaseFiles";
import { demoNodes, shortestPath } from "../data/strideDemoGraph";

const control = "border-2 border-black px-3 py-2 font-bold text-sm hover:bg-comic-yellow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black";
const headline = "font-display text-2xl";
const publicSource = "https://github.com/LakshitNirwan/STRIDE/blob/ac4eaca641e212b092bb54314cdd66bd4c08b646/map_data/sjt-0.json";

function Visuals({ data }: { data: LiveCaseData }) {
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const shot = data.screenshots[index];
  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-3 items-center">
        {data.screenshots.map((item, position) => (
          <button type="button" key={item.image} aria-pressed={position === index}
            className={`${control} ${position === index ? "bg-comic-yellow" : "bg-white"}`}
            onClick={() => { setIndex(position); setZoom(false); }}>
            VIEW {position + 1}
          </button>
        ))}
        <button type="button" className={`${control} bg-white ml-auto`} aria-pressed={zoom} onClick={() => setZoom(!zoom)}>
          {zoom ? "FIT" : "ZOOM IN"}
        </button>
      </div>
      <figure className="border-2 border-black bg-black">
        <div className={`overflow-auto ${zoom ? "max-h-[450px]" : ""}`}>
          <img src={shot.image} alt={shot.alt} loading="lazy" decoding="async"
            className={zoom ? "max-w-none w-[1000px]" : "w-full max-h-[450px] object-contain"} />
        </div>
        <figcaption className="bg-white p-2 text-sm">{shot.caption}</figcaption>
      </figure>
      <a className="inline-block mt-2 font-bold underline" href={shot.url} target="_blank" rel="noopener noreferrer">View original page ↗</a>
      {data.kind === "stride" && <p className="text-sm mt-2">Switch to the demo tab to explore the public campus graph without campus credentials.</p>}
    </div>
  );
}

function Blueprint({ data }: { data: LiveCaseData }) {
  const [step, setStep] = useState(0);
  return (
    <div>
      <p className="text-sm font-bold mb-3">{data.kind === "research" ? "PROPOSED ARCHITECTURE" : "SYSTEM BLUEPRINT"} · SELECT A COMPONENT</p>
      <div className="flex flex-wrap gap-2 items-stretch">
        {data.blueprint.map((item, index) => (
          <div key={item.label} className="flex items-center gap-1 flex-1 min-w-[110px]">
            <button type="button" aria-pressed={step === index} onClick={() => setStep(index)}
              className={`${control} flex-1 h-full text-left ${step === index ? "bg-comic-yellow" : "bg-white"}`}>
              <span className="block text-xs">0{index + 1}</span>{item.label}
            </button>
            {index < data.blueprint.length - 1 && <span aria-hidden="true" className="font-bold">→</span>}
          </div>
        ))}
      </div>
      <p className="bg-white border-2 border-black p-3 mt-3 min-h-[76px] text-sm" aria-live="polite">
        <strong>{data.blueprint[step].label}:</strong> {data.blueprint[step].description}
      </p>
      <p className="text-xs mt-2 text-gray-700">{data.note}</p>
    </div>
  );
}

function StrideDemo() {
  const [start, setStart] = useState("sjt_entrance_G");
  const [end, setEnd] = useState("G13");
  const route = shortestPath(demoNodes, start, end);
  const byId = new Map(demoNodes.map(n => [n.id,n]));
  const edges = demoNodes.flatMap(node => node.neighbors.filter(next => node.id < next).map(next => [node,byId.get(next)!] as const));
  const points = route.map(id => byId.get(id)!).map(node => `${node.x},${node.y}`).join(" ");
  const choices = demoNodes.filter(n => n.id === "sjt_entrance_G" || n.id === "G13" || /^G\d+$/.test(n.id));
  return (
    <div>
      <p className="font-bold mb-2">TRY A ROUTE · SJT GROUND-FLOOR SAMPLE</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
        <label className="font-bold text-sm">From
          <select value={start} onChange={e => setStart(e.target.value)} className="block border-2 border-black bg-white p-2 w-full mt-1">
            {choices.map(n => <option value={n.id} key={n.id}>{n.label}</option>)}
          </select>
        </label>
        <label className="font-bold text-sm">To
          <select value={end} onChange={e => setEnd(e.target.value)} className="block border-2 border-black bg-white p-2 w-full mt-1">
            {choices.map(n => <option value={n.id} key={n.id}>{n.label}</option>)}
          </select>
        </label>
      </div>
      <div className="border-2 border-black bg-[#182020] p-2 text-white">
        <svg viewBox="0 0 100 108" className="block w-full max-h-[290px]" aria-label="Interactive SJT sample map graph showing selected shortest route" role="img">
          {edges.map(([a,b]) => <line key={a.id+b.id} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#697574" strokeWidth="1.1" strokeDasharray="2 1" />)}
          {route.length > 1 && <polyline points={points} fill="none" stroke="#FF684F" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />}
          {demoNodes.map(n => <g key={n.id}>
            <circle cx={n.x} cy={n.y} r={n.id === start || n.id === end ? 2.5 : 1.65} fill={n.id === start ? "#4DDCFF" : n.id === end ? "#FFD84D" : route.includes(n.id) ? "#FF684F" : "#b8c1c1"} stroke="#111" strokeWidth=".5" />
            {choices.some(choice => choice.id === n.id) && <text x={n.x} y={n.y + (n.id === "G13" ? -4 : 5)} fontSize="3.05" fontWeight="700" textAnchor="middle" fill="white" stroke="#182020" strokeWidth=".3" paintOrder="stroke">{n.id === "G13" ? "Canteen" : n.id.startsWith("G") ? n.id : n.id === "sjt_entrance_G" ? "Entrance" : n.label}</text>}
          </g>)}
        </svg>
        <p className="text-xs text-center">Cyan: start · Gold: destination · Red: chosen path</p>
      </div>
      <p aria-live="polite" className="mt-2 font-bold text-sm">{route.length ? route.map(id => byId.get(id)?.label).join(" → ") : "No path through this sample graph."}</p>
      <p className="mt-2 text-xs text-gray-700">Uses Dijkstra on a limited excerpt of the repository's SJT data. Distances are schematic, not walking directions. <a href={publicSource} target="_blank" rel="noopener noreferrer" className="underline">View source data ↗</a></p>
    </div>
  );
}

function ClubDemo() {
  const [loaded,setLoaded] = useState(false);
  return (
    <div>
      <p className="font-bold mb-2">LIVE DOMAINS EXPERIENCE</p>
      <p className="text-sm mb-3">Explore the published club site, including the interactive domain puzzle. Launching loads the original public page, not a simulation.</p>
      <button type="button" onClick={() => setLoaded(!loaded)} className={`${control} bg-comic-yellow`}>{loaded ? "CLOSE LIVE DEMO" : "LAUNCH LIVE DEMO"}</button>
      {loaded && <iframe title="Creativity Club live Domains page" src="https://cc-jy3r.vercel.app/domains"
        className="mt-3 border-2 border-black w-full h-[380px] bg-black"
        loading="lazy" referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin"
        allow="camera 'none'; microphone 'none'; autoplay 'none'; geolocation 'none'" />}
      <p className="mt-3 text-sm">If the embedded view is unavailable, <a className="underline font-bold" href="https://cc-jy3r.vercel.app/domains" target="_blank" rel="noopener noreferrer">open the original interactive page ↗</a>.</p>
    </div>
  );
}

const researchSteps = [
  { label: "Expected boundary", text: "A synthetic test application should only disclose information to an authorized role." },
  { label: "Collect evidence", text: "A controlled assessment records a response and relevant test metadata. No real user data is involved." },
  { label: "Verify outcome", text: "A reviewer compares the observed response against the predefined security expectation." },
  { label: "Learn from validation", text: "Planned: validated historical assessment records inform a future task-specific model. No training or evaluation result is claimed." },
];

function ResearchDemo() {
  const [step,setStep] = useState(0);
  return (
    <div>
      <p className="text-xs font-bold bg-comic-yellow border-2 border-black inline-block px-2 py-1 mb-3">PROPOSED WORKFLOW · ILLUSTRATIVE ONLY</p>
      <div className="border-2 border-black bg-white p-4" aria-live="polite">
        <p className="text-xs font-bold">STEP {step+1} OF {researchSteps.length}</p>
        <h4 className={`${headline} mt-1`}>{researchSteps[step].label}</h4>
        <p className="text-sm mt-2">{researchSteps[step].text}</p>
      </div>
      <div className="flex justify-between gap-2 mt-3">
        <button className={`${control} bg-white disabled:opacity-40`} type="button" disabled={step===0} onClick={()=>setStep(step-1)}>PREVIOUS</button>
        <button className={`${control} bg-comic-yellow`} type="button" onClick={()=>setStep(step===researchSteps.length-1?0:step+1)}>{step===researchSteps.length-1?"RESTART":"NEXT STEP"}</button>
      </div>
    </div>
  );
}

export default function LiveCaseFile({ projectId }: { projectId: number }) {
  const data = liveCaseFiles[projectId];
  const [tab, setTab] = useState<"visuals"|"blueprint"|"demo">(data?.screenshots.length ? "visuals" : "blueprint");
  if (!data) return null;
  const tabs = [
    ...(data.screenshots.length ? [{ id:"visuals" as const, label:"SCREENSHOTS" }] : []),
    { id:"blueprint" as const,label:"BLUEPRINT" },
    { id:"demo" as const,label:data.kind === "research" ? "WALKTHROUGH" : "DEMO" },
  ];
  return (
    <details className="border-4 border-black mb-6 bg-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
      <summary className="cursor-pointer bg-comic-yellow px-3 py-3 font-display text-xl">{data.kind === "research" ? "EXPLORE RESEARCH CASE FILE" : "EXPLORE LIVE CASE FILE"}</summary>
      <div className="p-3 sm:p-4 border-t-2 border-black">
        <div className="flex flex-wrap gap-2 mb-4" role="group" aria-label="Case file view">
          {tabs.map(({id,label}) => <button type="button" key={id} aria-pressed={tab===id}
            className={`${control} ${tab===id?"bg-comic-yellow":"bg-white"}`} onClick={()=>setTab(id)}>{label}</button>)}
        </div>
        {tab==="visuals" && <Visuals data={data} />}
        {tab==="blueprint" && <Blueprint data={data} />}
        {tab==="demo" && (data.kind==="stride" ? <StrideDemo /> : data.kind==="club" ? <ClubDemo /> : <ResearchDemo />)}
      </div>
    </details>
  );
}
