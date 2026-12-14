import React, {
  useState,
  useEffect,
  useMemo,
  useRef,
  createContext,
  useContext,
} from "react";
import {
  Mail,
  Phone,
  MapPin,
  Sun,
  Moon,
  ExternalLink,
  Code2,
  Layers,
  Zap,
  Briefcase,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  Play,
  Trash2,
  Link2,
  Download,
  GripVertical,
  RotateCcw,
} from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

const PROFILE = {
  name: "Naveen Saini",
  title: "Technical Lead & Senior Frontend Engineer",
  tagline:
    "8+ years architecting scalable React, Next.js, and TypeScript web applications with high-performance UI systems, visual BPMN/Camunda workflow builders, and clean frontend architecture.",
  location: "Gurugram, Delhi-NCR, India",
  phone: "+91 93194 21667",
  email: "naveen1714@gmail.com",
  github: "https://github.com/naveen1714",
  linkedin: "https://linkedin.com/in/naveen-saini-dev",
};

const SKILLS: Record<string, string[]> = {
  "Frontend Core": [
    "React 18/19",
    "Next.js (App Router)",
    "TypeScript",
    "JavaScript (ES6+)",
    "HTML5 / CSS3",
    "Tailwind CSS",
  ],
  "State & Data": [
    "Redux Toolkit",
    "React Query / TanStack",
    "Context API",
    "REST APIs",
    "GraphQL",
  ],
  "Workflow & Arch": [
    "BPMN 2.0 / Camunda",
    "Visual Canvas / SVG",
    "Code Splitting",
    "List Virtualization",
    "Micro-Frontends",
  ],
  "Backend & Tooling": [
    "Node.js",
    "Express",
    "PostgreSQL / MongoDB",
    "Git / GitHub",
    "Vite",
    "CI/CD & Vercel",
  ],
};

const EXPERIENCE: ExperienceItem[] = [
  {
    role: "Senior Frontend Engineer / Technical Lead",
    company: "SourceFuse Technologies India",
    period: "2021 — Dec 2026 (5 yrs 10 mos)",
    location: "Noida / Hybrid",
    highlights: [
      "Architected modular React & TypeScript enterprise platforms, reducing bundle size by 35% via route-level code splitting and lazy loading.",
      "Engineered drag-and-drop BPMN 2.0 / Camunda campaign workflow builders and rich-text template studios with real-time XML & variable binding.",
      "Mentored frontend engineers, led PR code reviews, and standardized reusable UI component libraries across multiple client teams.",
    ],
  },
  {
    role: "Technical Associate (Frontend Engineering)",
    company: "Policybazaar.com",
    period: "Previous Tenure",
    location: "Gurugram, India",
    highlights: [
      "Built high-conversion consumer insurance comparison funnels with responsive React interfaces and optimized Core Web Vitals.",
      "Collaborated with product and API teams to streamline multi-step form validation and state persistence.",
    ],
  },
  {
    role: "Software Engineer",
    company: "Bhadani Technology",
    period: "Early Career",
    location: "India",
    highlights: [
      "Developed responsive single-page web applications and reusable JavaScript UI modules.",
    ],
  },
];

/* =========================================================
   INTERACTIVE DEMO 1: BPMN 2.0 / Camunda Visual Campaign Modeler
   - Drag & Drop events/tasks/gateways from palette onto canvas
   - Drag nodes freely around the canvas to arrange flow
   - Link nodes with Sequence Flows + conditions
   - Configure Camunda properties (topic, timer, assignee, expression)
   - Simulate token execution & inspect live BPMN 2.0 XML
   ========================================================= */
type BpmnNodeType =
  | "startEvent"
  | "timerEvent"
  | "serviceTask"
  | "userTask"
  | "exclusiveGateway"
  | "endEvent";

interface BpmnNode {
  id: string;
  type: BpmnNodeType;
  label: string;
  x: number;
  y: number;
  camundaTopic?: string;
  camundaAssignee?: string;
  timerDuration?: string;
}

interface BpmnEdge {
  id: string;
  source: string;
  target: string;
  condition?: string;
}

const PALETTE_ITEMS: {
  type: BpmnNodeType;
  title: string;
  subtitle: string;
  badge: string;
}[] = [
  {
    type: "startEvent",
    title: "Start Event",
    subtitle: "Campaign Trigger",
    badge: "Event",
  },
  {
    type: "timerEvent",
    title: "Timer Catch Event",
    subtitle: "Wait / Delay (ISO)",
    badge: "Timer",
  },
  {
    type: "serviceTask",
    title: "Service Task",
    subtitle: "External Worker Topic",
    badge: "Camunda",
  },
  {
    type: "userTask",
    title: "User Task",
    subtitle: "Human Approval",
    badge: "Task",
  },
  {
    type: "exclusiveGateway",
    title: "Exclusive Gateway",
    subtitle: "XOR Branch Rule",
    badge: "Gateway",
  },
  {
    type: "endEvent",
    title: "End Event",
    subtitle: "Campaign Complete",
    badge: "Event",
  },
];

const INITIAL_CAMPAIGN_NODES: BpmnNode[] = [
  {
    id: "Start_Campaign",
    type: "startEvent",
    label: "User Signup",
    x: 55,
    y: 120,
  },
  {
    id: "Task_WelcomeEmail",
    type: "serviceTask",
    label: "Send Welcome Email",
    x: 185,
    y: 120,
    camundaTopic: "send-email-worker",
  },
  {
    id: "Timer_Wait24h",
    type: "timerEvent",
    label: "Wait 24 Hours",
    x: 345,
    y: 120,
    timerDuration: "PT24H",
  },
  {
    id: "Gateway_Opened",
    type: "exclusiveGateway",
    label: "Opened?",
    x: 475,
    y: 120,
  },
  {
    id: "Task_PushOffer",
    type: "serviceTask",
    label: "Trigger Push Offer",
    x: 615,
    y: 55,
    camundaTopic: "push-notification",
  },
  {
    id: "Task_SalesFollowup",
    type: "userTask",
    label: "Sales Call Task",
    x: 615,
    y: 185,
    camundaAssignee: "campaign-lead",
  },
  { id: "End_Campaign", type: "endEvent", label: "Completed", x: 765, y: 120 },
];

const INITIAL_CAMPAIGN_EDGES: BpmnEdge[] = [
  { id: "Flow_1", source: "Start_Campaign", target: "Task_WelcomeEmail" },
  { id: "Flow_2", source: "Task_WelcomeEmail", target: "Timer_Wait24h" },
  { id: "Flow_3", source: "Timer_Wait24h", target: "Gateway_Opened" },
  {
    id: "Flow_4",
    source: "Gateway_Opened",
    target: "Task_PushOffer",
    condition: "${opened == true}",
  },
  {
    id: "Flow_5",
    source: "Gateway_Opened",
    target: "Task_SalesFollowup",
    condition: "${opened == false}",
  },
  { id: "Flow_6", source: "Task_PushOffer", target: "End_Campaign" },
  { id: "Flow_7", source: "Task_SalesFollowup", target: "End_Campaign" },
];

function BpmnCampaignModelerDemo() {
  const [campaignName, setCampaignName] = useState<string>(
    "onboarding_drip_campaign",
  );
  const [nodes, setNodes] = useState<BpmnNode[]>(INITIAL_CAMPAIGN_NODES);
  const [edges, setEdges] = useState<BpmnEdge[]>(INITIAL_CAMPAIGN_EDGES);
  const [selectedNodeId, setSelectedNodeId] =
    useState<string>("Task_WelcomeEmail");
  const [connectFromId, setConnectFromId] = useState<string | null>(null);
  const [activeSimNodeId, setActiveSimNodeId] = useState<string | null>(null);
  const [simBranchYes, setSimBranchYes] = useState<boolean>(true);
  const [simLogs, setSimLogs] = useState<string[]>([
    "Ready: Drag elements from left palette onto canvas, drag nodes to reposition, or click 'Simulate Campaign'.",
  ]);
  const [showXml, setShowXml] = useState<boolean>(false);

  const canvasRef = useRef<HTMLDivElement | null>(null);
  const draggingNodeRef = useRef<{
    id: string;
    offsetX: number;
    offsetY: number;
  } | null>(null);

  const selectedNode = useMemo(
    () => nodes.find((n) => n.id === selectedNodeId) || null,
    [nodes, selectedNodeId],
  );

  // Drop new element from Palette onto Canvas
  const handlePaletteDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    type: BpmnNodeType,
  ) => {
    e.dataTransfer.setData("application/bpmn-type", type);
    e.dataTransfer.effectAllowed = "copy";
  };

  const handleCanvasDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "copy";
  };

  const handleCanvasDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const type = e.dataTransfer.getData(
      "application/bpmn-type",
    ) as BpmnNodeType;
    if (!type || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = Math.max(45, Math.min(rect.width - 65, e.clientX - rect.left));
    const y = Math.max(40, Math.min(rect.height - 45, e.clientY - rect.top));

    const suffix = Math.floor(100 + Math.random() * 900);
    const defaults: Record<BpmnNodeType, Partial<BpmnNode>> = {
      startEvent: { id: `Start_${suffix}`, label: "Campaign Start" },
      timerEvent: {
        id: `Timer_${suffix}`,
        label: "Wait 12h",
        timerDuration: "PT12H",
      },
      serviceTask: {
        id: `Service_${suffix}`,
        label: "Send SMS / Email",
        camundaTopic: "campaign-dispatch",
      },
      userTask: {
        id: `UserTask_${suffix}`,
        label: "Review Lead",
        camundaAssignee: "marketing-ops",
      },
      exclusiveGateway: { id: `Gateway_${suffix}`, label: "Clicked?" },
      endEvent: { id: `End_${suffix}`, label: "End Flow" },
    };

    const newNode: BpmnNode = {
      id: defaults[type].id!,
      type,
      label: defaults[type].label!,
      x: Math.round(x),
      y: Math.round(y),
      camundaTopic: defaults[type].camundaTopic,
      camundaAssignee: defaults[type].camundaAssignee,
      timerDuration: defaults[type].timerDuration,
    };

    setNodes((prev) => [...prev, newNode]);
    setSelectedNodeId(newNode.id);
    setSimLogs((prev) => [
      `Added ${newNode.type} (${newNode.id}) at (${newNode.x}, ${newNode.y})`,
      ...prev.slice(0, 5),
    ]);
  };

  // Reposition existing nodes smoothly on canvas
  const handleNodePointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    node: BpmnNode,
  ) => {
    e.stopPropagation();
    if (connectFromId) {
      if (connectFromId !== node.id) {
        const exists = edges.some(
          (ed) => ed.source === connectFromId && ed.target === node.id,
        );
        if (!exists) {
          const sourceNode = nodes.find((n) => n.id === connectFromId);
          const newEdge: BpmnEdge = {
            id: `Flow_${Date.now().toString().slice(-4)}`,
            source: connectFromId,
            target: node.id,
            condition:
              sourceNode?.type === "exclusiveGateway"
                ? "${engaged == true}"
                : undefined,
          };
          setEdges((prev) => [...prev, newEdge]);
          setSimLogs((prev) => [
            `Connected ${connectFromId} → ${node.id}`,
            ...prev.slice(0, 5),
          ]);
        }
      }
      setConnectFromId(null);
      setSelectedNodeId(node.id);
      return;
    }

    setSelectedNodeId(node.id);
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    draggingNodeRef.current = {
      id: node.id,
      offsetX: e.clientX - rect.left - node.x,
      offsetY: e.clientY - rect.top - node.y,
    };
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingNodeRef.current || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const { id, offsetX, offsetY } = draggingNodeRef.current;
    const nextX = Math.max(
      45,
      Math.min(rect.width - 65, Math.round(e.clientX - rect.left - offsetX)),
    );
    const nextY = Math.max(
      38,
      Math.min(rect.height - 42, Math.round(e.clientY - rect.top - offsetY)),
    );

    setNodes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, x: nextX, y: nextY } : n)),
    );
  };

  const handleCanvasPointerUp = () => {
    draggingNodeRef.current = null;
  };

  const updateSelectedNode = (patch: Partial<BpmnNode>) => {
    if (!selectedNode) return;
    setNodes((prev) =>
      prev.map((n) => (n.id === selectedNode.id ? { ...n, ...patch } : n)),
    );
  };

  const deleteSelectedNode = () => {
    if (!selectedNode) return;
    const targetId = selectedNode.id;
    setNodes((prev) => prev.filter((n) => n.id !== targetId));
    setEdges((prev) =>
      prev.filter((ed) => ed.source !== targetId && ed.target !== targetId),
    );
    setSelectedNodeId("");
    setSimLogs((prev) => [
      `Removed element ${targetId} and attached sequence flows`,
      ...prev.slice(0, 5),
    ]);
  };

  const resetTemplate = () => {
    setNodes(INITIAL_CAMPAIGN_NODES);
    setEdges(INITIAL_CAMPAIGN_EDGES);
    setSelectedNodeId("Task_WelcomeEmail");
    setActiveSimNodeId(null);
    setConnectFromId(null);
    setSimLogs(["Reset canvas to default Camunda Drip Campaign blueprint."]);
  };

  // Run visual token execution along the user's custom graph
  const simulateWorkflow = () => {
    const startNode = nodes.find((n) => n.type === "startEvent") || nodes[0];
    if (!startNode) return;

    const path: BpmnNode[] = [];
    const visited = new Set<string>();
    let curr: BpmnNode | undefined = startNode;

    while (curr && !visited.has(curr.id)) {
      visited.add(curr.id);
      path.push(curr);
      const outgoing = edges.filter((e) => e.source === curr!.id);
      if (outgoing.length === 0) break;

      let chosenEdge = outgoing[0];
      if (curr.type === "exclusiveGateway" && outgoing.length > 1) {
        chosenEdge = simBranchYes ? outgoing[0] : outgoing[1];
      }
      curr = nodes.find((n) => n.id === chosenEdge.target);
    }

    setSimLogs([
      `Started Camunda instance for '${campaignName}' (Branch: ${simBranchYes ? "Path A / True" : "Path B / False"})`,
    ]);
    path.forEach((stepNode, idx) => {
      setTimeout(() => {
        setActiveSimNodeId(stepNode.id);
        setSelectedNodeId(stepNode.id);
        const detail =
          stepNode.type === "serviceTask"
            ? `External worker locked topic '${stepNode.camundaTopic || "default"}'`
            : stepNode.type === "timerEvent"
              ? `Timer scheduled (${stepNode.timerDuration || "PT1H"})`
              : stepNode.type === "userTask"
                ? `Assigned to '${stepNode.camundaAssignee || "lead"}'`
                : stepNode.type === "exclusiveGateway"
                  ? `Evaluated XOR condition → ${simBranchYes ? "Branch 1" : "Branch 2"}`
                  : "Token passed";

        setSimLogs((prev) => [
          `[${idx + 1}/${path.length}] ${stepNode.label}: ${detail}`,
          ...prev.slice(0, 5),
        ]);
        if (idx === path.length - 1) {
          setTimeout(() => setActiveSimNodeId(null), 900);
        }
      }, idx * 550);
    });
  };

  // Dynamically generate valid Camunda BPMN 2.0 XML from the current canvas state
  const bpmnXml = useMemo(() => {
    const nodeLines = nodes
      .map((n) => {
        if (n.type === "startEvent")
          return `    <bpmn:startEvent id="${n.id}" name="${n.label}" />`;
        if (n.type === "endEvent")
          return `    <bpmn:endEvent id="${n.id}" name="${n.label}" />`;
        if (n.type === "timerEvent") {
          return `    <bpmn:intermediateCatchEvent id="${n.id}" name="${n.label}">
      <bpmn:timerEventDefinition><bpmn:timeDuration>${n.timerDuration || "PT1H"}</bpmn:timeDuration></bpmn:timerEventDefinition>
    </bpmn:intermediateCatchEvent>`;
        }
        if (n.type === "serviceTask") {
          return `    <bpmn:serviceTask id="${n.id}" name="${n.label}" camunda:type="external" camunda:topic="${n.camundaTopic || "worker-topic"}" />`;
        }
        if (n.type === "userTask") {
          return `    <bpmn:userTask id="${n.id}" name="${n.label}" camunda:assignee="${n.camundaAssignee || "campaign-lead"}" />`;
        }
        return `    <bpmn:exclusiveGateway id="${n.id}" name="${n.label}" />`;
      })
      .join("\n");

    const edgeLines = edges
      .map((e) =>
        e.condition
          ? `    <bpmn:sequenceFlow id="${e.id}" sourceRef="${e.source}" targetRef="${e.target}">
      <bpmn:conditionExpression xsi:type="bpmn:tFormalExpression">${e.condition}</bpmn:conditionExpression>
    </bpmn:sequenceFlow>`
          : `    <bpmn:sequenceFlow id="${e.id}" sourceRef="${e.source}" targetRef="${e.target}" />`,
      )
      .join("\n");

    return `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
                  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
                  xmlns:camunda="http://camunda.org/schema/1.0/bpmn"
                  targetNamespace="http://camunda.org/examples">
  <bpmn:process id="${campaignName}" name="${campaignName}" isExecutable="true">
${nodeLines}
${edgeLines}
  </bpmn:process>
</bpmn:definitions>`;
  }, [nodes, edges, campaignName]);

  const downloadBpmnXml = () => {
    const blob = new Blob([bpmnXml], { type: "application/xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${campaignName || "campaign"}.bpmn`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-4">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-semibold text-slate-500">Process ID:</span>
          <input
            value={campaignName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
              setCampaignName(e.target.value.replace(/\s+/g, "_"))
            }
            className="px-2.5 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono w-48"
          />
          <label className="inline-flex items-center gap-1.5 ml-2 cursor-pointer text-slate-600 dark:text-slate-300">
            <input
              type="checkbox"
              checked={simBranchYes}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setSimBranchYes(e.target.checked)
              }
              className="rounded text-indigo-600"
            />
            <span>
              Gateway Path:{" "}
              {simBranchYes ? "True (Branch 1)" : "False (Branch 2)"}
            </span>
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={simulateWorkflow}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-emerald-600 text-white hover:bg-emerald-500"
          >
            <Play className="w-3.5 h-3.5" /> Simulate Campaign
          </button>
          <button
            type="button"
            onClick={() => setShowXml((v) => !v)}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {showXml ? "Visual Canvas" : "Inspect BPMN XML"}
          </button>
          <button
            type="button"
            onClick={downloadBpmnXml}
            className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <Download className="w-3.5 h-3.5" /> .bpmn
          </button>
          <button
            type="button"
            onClick={resetTemplate}
            title="Reset default campaign flow"
            className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {showXml ? (
        <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto">
          <pre>{bpmnXml}</pre>
        </div>
      ) : (
        <div className="grid lg:grid-cols-12 gap-4">
          {/* Left Drag-and-Drop BPMN Palette */}
          <div className="lg:col-span-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              BPMN 2.0 Palette (Drag to Canvas)
            </div>
            <div className="space-y-1.5">
              {PALETTE_ITEMS.map((item) => (
                <div
                  key={item.type}
                  draggable
                  onDragStart={(e) => handlePaletteDragStart(e, item.type)}
                  className="flex items-center justify-between p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 cursor-grab active:cursor-grabbing hover:border-indigo-500 transition"
                >
                  <div className="flex items-center gap-2">
                    <GripVertical className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <div>
                      <div className="text-xs font-semibold">{item.title}</div>
                      <div className="text-[10px] text-slate-500">
                        {item.subtitle}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300">
                    {item.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Center Interactive Canvas */}
          <div className="lg:col-span-6 space-y-2">
            <div
              ref={canvasRef}
              onDragOver={handleCanvasDragOver}
              onDrop={handleCanvasDrop}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerLeave={handleCanvasPointerUp}
              onClick={() => setConnectFromId(null)}
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(148,163,184,0.28) 1px, transparent 1px)",
                backgroundSize: "18px 18px",
              }}
              className="relative h-[300px] w-full rounded-xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 overflow-hidden select-none"
            >
              {connectFromId && (
                <div className="absolute top-2 left-2 z-20 px-2.5 py-1 rounded bg-amber-500 text-white text-[11px] font-medium shadow">
                  Click any target node to connect from{" "}
                  <strong>{connectFromId}</strong>...
                </div>
              )}

              {/* SVG Sequence Flow Connectors */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                <defs>
                  <marker
                    id="bpmn-arrow"
                    markerWidth="8"
                    markerHeight="8"
                    refX="7"
                    refY="4"
                    orient="auto"
                  >
                    <path d="M0,0 L8,4 L0,8 Z" fill="#6366f1" />
                  </marker>
                </defs>
                {edges.map((edge) => {
                  const src = nodes.find((n) => n.id === edge.source);
                  const tgt = nodes.find((n) => n.id === edge.target);
                  if (!src || !tgt) return null;
                  const midX = (src.x + tgt.x) / 2;
                  const midY = (src.y + tgt.y) / 2;
                  return (
                    <g key={edge.id}>
                      <line
                        x1={src.x}
                        y1={src.y}
                        x2={tgt.x}
                        y2={tgt.y}
                        stroke="#6366f1"
                        strokeWidth="2"
                        markerEnd="url(#bpmn-arrow)"
                      />
                      {edge.condition && (
                        <text
                          x={midX}
                          y={midY - 6}
                          textAnchor="middle"
                          className="fill-slate-500 dark:fill-slate-400 text-[9px] font-mono"
                        >
                          {edge.condition}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>

              {/* Draggable BPMN Nodes */}
              {nodes.map((node) => {
                const isSelected = node.id === selectedNodeId;
                const isSimActive = node.id === activeSimNodeId;
                const ringClass = isSimActive
                  ? "ring-4 ring-emerald-400 border-emerald-500 scale-105"
                  : isSelected
                    ? "ring-2 ring-indigo-500 border-indigo-500"
                    : "border-slate-400 dark:border-slate-600";

                return (
                  <div
                    key={node.id}
                    onPointerDown={(e) => handleNodePointerDown(e, node)}
                    style={{
                      left: node.x,
                      top: node.y,
                      transform: "translate(-50%, -50%)",
                    }}
                    className="absolute z-10 cursor-move flex flex-col items-center group"
                  >
                    {node.type === "startEvent" && (
                      <div
                        className={`w-10 h-10 rounded-full bg-emerald-50 dark:bg-emerald-950 border-2 flex items-center justify-center shadow-sm transition ${ringClass}`}
                      >
                        <div className="w-3 h-3 rounded-full bg-emerald-500" />
                      </div>
                    )}

                    {node.type === "endEvent" && (
                      <div
                        className={`w-10 h-10 rounded-full bg-rose-50 dark:bg-rose-950 border-4 flex items-center justify-center shadow-sm transition ${ringClass}`}
                      >
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                      </div>
                    )}

                    {node.type === "timerEvent" && (
                      <div
                        className={`w-10 h-10 rounded-full bg-amber-50 dark:bg-amber-950 border-2 border-dashed flex items-center justify-center text-[10px] font-bold text-amber-600 shadow-sm transition ${ringClass}`}
                      >
                        ⏱
                      </div>
                    )}

                    {node.type === "exclusiveGateway" && (
                      <div
                        className={`w-10 h-10 rotate-45 bg-amber-50 dark:bg-amber-950 border-2 flex items-center justify-center shadow-sm transition ${ringClass}`}
                      >
                        <span className="-rotate-45 font-extrabold text-xs text-amber-600">
                          X
                        </span>
                      </div>
                    )}

                    {(node.type === "serviceTask" ||
                      node.type === "userTask") && (
                      <div
                        className={`px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-900 border-2 shadow-sm min-w-[96px] text-center transition ${ringClass}`}
                      >
                        <div className="text-[9px] font-mono uppercase text-indigo-500">
                          {node.type === "serviceTask"
                            ? "⚙ Service"
                            : "👤 User"}
                        </div>
                        <div className="text-[11px] font-semibold truncate max-w-[105px]">
                          {node.label}
                        </div>
                      </div>
                    )}

                    <span className="mt-1 px-1.5 py-0.2 rounded bg-white/90 dark:bg-slate-900/90 text-[10px] font-medium text-slate-700 dark:text-slate-300 whitespace-nowrap">
                      {node.type === "serviceTask" || node.type === "userTask"
                        ? node.id
                        : node.label}
                    </span>
                  </div>
                );
              })}
            </div>
            <p className="text-[11px] text-slate-500">
              Tip: Drag any element from the left palette onto the grid, drag
              existing nodes to rearrange, or select a node and click{" "}
              <strong>Connect Next</strong> to draw sequence flows.
            </p>
          </div>

          {/* Right Camunda Properties Panel */}
          <div className="lg:col-span-3 p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Camunda Properties Panel
            </div>

            {selectedNode ? (
              <div className="space-y-2.5 text-xs">
                <div>
                  <label className="block text-[11px] text-slate-500 mb-0.5">
                    Element ID
                  </label>
                  <input
                    value={selectedNode.id}
                    disabled
                    className="w-full px-2 py-1 rounded border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 font-mono text-[11px]"
                  />
                </div>
                <div>
                  <label className="block text-[11px] text-slate-500 mb-0.5">
                    Step Label
                  </label>
                  <input
                    value={selectedNode.label}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      updateSelectedNode({ label: e.target.value })
                    }
                    className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
                  />
                </div>

                {selectedNode.type === "serviceTask" && (
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-0.5">
                      camunda:topic (External Worker)
                    </label>
                    <input
                      value={selectedNode.camundaTopic || ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateSelectedNode({ camundaTopic: e.target.value })
                      }
                      className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                    />
                  </div>
                )}

                {selectedNode.type === "userTask" && (
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-0.5">
                      camunda:assignee
                    </label>
                    <input
                      value={selectedNode.camundaAssignee || ""}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateSelectedNode({ camundaAssignee: e.target.value })
                      }
                      className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                    />
                  </div>
                )}

                {selectedNode.type === "timerEvent" && (
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-0.5">
                      ISO-8601 Timer Duration
                    </label>
                    <input
                      value={selectedNode.timerDuration || "PT24H"}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        updateSelectedNode({ timerDuration: e.target.value })
                      }
                      className="w-full px-2 py-1 rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 font-mono"
                    />
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setConnectFromId(selectedNode.id);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 rounded bg-indigo-600 text-white hover:bg-indigo-500 font-medium"
                  >
                    <Link2 className="w-3.5 h-3.5" /> Connect Next
                  </button>
                  <button
                    type="button"
                    onClick={deleteSelectedNode}
                    title="Delete element"
                    className="p-1.5 rounded bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-400 border border-rose-200 dark:border-rose-800 hover:opacity-80"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">
                Click any node on the canvas to configure Camunda properties.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Execution & Modeling Audit Log */}
      <div className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-1">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Camunda Engine & Modeler Event Stream
        </div>
        {simLogs.map((log, i) => (
          <div
            key={i}
            className="text-xs font-mono text-slate-600 dark:text-slate-300"
          >
            • {log}
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   INTERACTIVE DEMO 2: API Rate-Limiter & Cache Inspector
   ========================================================= */
interface RequestTrace {
  id: number;
  query: string;
  outcome: "CACHE_HIT" | "ABORTED_RACE" | "NETWORK_200";
  latencyMs: number;
}

function ApiCacheInspectorDemo() {
  const [query, setQuery] = useState<string>("");
  const [cache, setCache] = useState<Record<string, string[]>>({
    react: [
      "React 19 Concurrent Rendering",
      "React Server Components",
      "React Custom Hooks",
    ],
    camunda: [
      "Camunda 8 Zeebe Engine",
      "External Task Worker Pattern",
      "BPMN 2.0 Gateways",
    ],
  });
  const [traces, setTraces] = useState<RequestTrace[]>([]);
  const [results, setResults] = useState<string[]>(cache.react);
  const [inFlight, setInFlight] = useState<boolean>(false);
  const reqCounter = useRef<number>(0);

  const runSearch = (rawTerm: string) => {
    setQuery(rawTerm);
    const term = rawTerm.trim().toLowerCase();
    if (!term) return;

    const currentReqId = ++reqCounter.current;

    if (cache[term]) {
      setResults(cache[term]);
      setInFlight(false);
      setTraces((prev) => [
        { id: currentReqId, query: term, outcome: "CACHE_HIT", latencyMs: 1 },
        ...prev.slice(0, 5),
      ]);
      return;
    }

    setInFlight(true);
    const simulatedDelay = 280;
    setTimeout(() => {
      if (currentReqId !== reqCounter.current) {
        setTraces((prev) => [
          {
            id: currentReqId,
            query: term,
            outcome: "ABORTED_RACE",
            latencyMs: simulatedDelay,
          },
          ...prev.slice(0, 5),
        ]);
        return;
      }

      const freshData = [
        `${rawTerm} — Architecture Blueprint`,
        `${rawTerm} — TypeScript SDK Integration`,
        `${rawTerm} — Performance Benchmark`,
      ];
      setCache((prev) => ({ ...prev, [term]: freshData }));
      setResults(freshData);
      setInFlight(false);
      setTraces((prev) => [
        {
          id: currentReqId,
          query: term,
          outcome: "NETWORK_200",
          latencyMs: simulatedDelay,
        },
        ...prev.slice(0, 5),
      ]);
    }, simulatedDelay);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <input
          value={query}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            runSearch(e.target.value)
          }
          placeholder="Type rapidly (e.g., 'react', 'camunda', 'graphql') to test AbortController & LRU cache..."
          className="flex-1 min-w-[260px] px-3 py-2 text-xs rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
        />
        {["react", "camunda", "typescript", "nextjs"].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => runSearch(preset)}
            className="px-2.5 py-1.5 text-xs rounded-md bg-slate-100 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-indigo-950"
          >
            {preset}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2">
          <div className="flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            <span>Resolved UI Payload</span>
            <span>{inFlight ? "Fetching..." : "Idle"}</span>
          </div>
          <ul className="space-y-1.5 text-xs">
            {results.map((item) => (
              <li
                key={item}
                className="p-2 rounded bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-1.5">
          <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Network & Race-Condition Trace Log
          </div>
          {traces.length === 0 && (
            <p className="text-xs text-slate-500">
              Click a preset pill or type in the search box to inspect traces.
            </p>
          )}
          {traces.map((t) => (
            <div
              key={t.id}
              className="flex items-center justify-between text-xs font-mono"
            >
              <span>
                #{t.id} "{t.query}"
              </span>
              <span
                className={
                  t.outcome === "CACHE_HIT"
                    ? "text-emerald-500"
                    : t.outcome === "ABORTED_RACE"
                      ? "text-amber-500"
                      : "text-sky-500"
                }
              >
                {t.outcome} ({t.latencyMs}ms)
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   INTERACTIVE DEMO 3: Rich-Text Variable Template Studio
   ========================================================= */
function RichTextStudioDemo() {
  const [template, setTemplate] = useState<string>(
    `<h4 class="font-bold text-base mb-1">Offer Summary — {{company}}</h4>
<p>Welcome <strong>{{candidate}}</strong>! You are joining as <strong>{{role}}</strong> on <strong>{{startDate}}</strong>.</p>`,
  );
  const [vars, setVars] = useState<Record<string, string>>({
    company: "Enterprise Tech",
    candidate: "Naveen Saini",
    role: "Technical Lead",
    startDate: "Jan 2027",
  });

  const insertVariable = (key: string) => {
    setTemplate((prev) => `${prev} {{${key}}}`);
  };

  const renderedPreview = useMemo(() => {
    return Object.entries(vars).reduce(
      (acc, [key, value]) => acc.replaceAll(`{{${key}}}`, value || `[${key}]`),
      template,
    );
  }, [template, vars]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {Object.keys(vars).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => insertVariable(key)}
            className="px-2.5 py-1 text-xs font-mono rounded bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:bg-indigo-950 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800"
          >
            + {`{{${key}}}`}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(vars).map(([key, val]) => (
              <input
                key={key}
                value={val}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                  setVars((prev) => ({ ...prev, [key]: e.target.value }))
                }
                placeholder={key}
                className="px-2.5 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
              />
            ))}
          </div>
          <textarea
            rows={4}
            value={template}
            onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
              setTemplate(e.target.value)
            }
            className="w-full p-2.5 text-xs font-mono rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900"
          />
        </div>

        <div className="p-4 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-sm">
          <div className="text-[11px] uppercase tracking-wider text-slate-400 mb-2 font-semibold">
            Live Compiled Output
          </div>
          <div dangerouslySetInnerHTML={{ __html: renderedPreview }} />
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   INTERACTIVE DEMO 4: Virtualized 10,000-Row Data Grid
   ========================================================= */
interface GridRow {
  id: number;
  engineer: string;
  stack: string;
  latency: string;
}

const ROW_HEIGHT = 36;
const VIEWPORT_HEIGHT = 216;

function VirtualizedGridDemo() {
  const [scrollTop, setScrollTop] = useState<number>(0);
  const [filter, setFilter] = useState<string>("");

  const rows = useMemo<GridRow[]>(
    () =>
      Array.from({ length: 10000 }, (_, i) => ({
        id: i + 1,
        engineer: `Module #${i + 1}`,
        stack:
          i % 3 === 0
            ? "React 19 + TS"
            : i % 3 === 1
              ? "Next.js App Router"
              : "Redux Toolkit",
        latency: `${(i % 12) + 4}ms`,
      })),
    [],
  );

  const filteredRows = useMemo(
    () =>
      rows.filter(
        (r) =>
          r.engineer.toLowerCase().includes(filter.toLowerCase()) ||
          r.stack.toLowerCase().includes(filter.toLowerCase()),
      ),
    [rows, filter],
  );

  const startIndex = Math.floor(scrollTop / ROW_HEIGHT);
  const visibleCount = Math.ceil(VIEWPORT_HEIGHT / ROW_HEIGHT) + 2;
  const visibleRows = filteredRows.slice(startIndex, startIndex + visibleCount);

  return (
    <div className="space-y-3">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <input
          value={filter}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            setFilter(e.target.value);
            setScrollTop(0);
          }}
          placeholder="Filter 10,000 virtualized rows..."
          className="px-3 py-1.5 text-xs rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 sm:w-64"
        />
        <span className="text-xs text-slate-500 dark:text-slate-400">
          Showing <strong>{visibleRows.length}</strong> DOM nodes out of{" "}
          <strong>{filteredRows.length.toLocaleString()}</strong> rows
        </span>
      </div>

      <div
        onScroll={(e: React.UIEvent<HTMLDivElement>) =>
          setScrollTop(e.currentTarget.scrollTop)
        }
        style={{ height: VIEWPORT_HEIGHT }}
        className="overflow-y-auto border border-slate-200 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-950 relative"
      >
        <div
          style={{
            height: filteredRows.length * ROW_HEIGHT,
            position: "relative",
          }}
        >
          <div
            style={{ transform: `translateY(${startIndex * ROW_HEIGHT}px)` }}
          >
            {visibleRows.map((row) => (
              <div
                key={row.id}
                style={{ height: ROW_HEIGHT }}
                className="grid grid-cols-4 items-center px-3 text-xs border-b border-slate-100 dark:border-slate-800"
              >
                <span className="font-mono text-indigo-600 dark:text-indigo-400">
                  #{row.id}
                </span>
                <span className="font-medium">{row.engineer}</span>
                <span className="text-slate-500">{row.stack}</span>
                <span className="text-right font-mono text-emerald-600 dark:text-emerald-400">
                  {row.latency}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================
   INTERACTIVE DEMO 5: Compound UI Component Kit
   ========================================================= */
interface TabsContextType {
  activeTab: string;
  setActiveTab: (val: string) => void;
}

const CompoundTabsContext = createContext<TabsContextType | null>(null);

function CompoundTabs({
  defaultValue,
  children,
}: {
  defaultValue: string;
  children: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState<string>(defaultValue);
  return (
    <CompoundTabsContext.Provider value={{ activeTab, setActiveTab }}>
      <div>{children}</div>
    </CompoundTabsContext.Provider>
  );
}

function CompoundTabTrigger({
  value,
  label,
}: {
  value: string;
  label: string;
}) {
  const ctx = useContext(CompoundTabsContext);
  if (!ctx) return null;
  const isActive = ctx.activeTab === value;
  return (
    <button
      type="button"
      onClick={() => ctx.setActiveTab(value)}
      className={`px-3 py-1.5 text-xs font-medium rounded-md transition ${
        isActive
          ? "bg-indigo-600 text-white"
          : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
      }`}
    >
      {label}
    </button>
  );
}

function CompoundTabContent({
  value,
  children,
}: {
  value: string;
  children: React.ReactNode;
}) {
  const ctx = useContext(CompoundTabsContext);
  if (!ctx || ctx.activeTab !== value) return null;
  return (
    <div className="mt-3 p-3 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-xs">
      {children}
    </div>
  );
}

/* =========================================================
   INLINE SOCIAL SVGs
   ========================================================= */
function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      />
    </svg>
  );
}

function LinkedInIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19ZM8.34 17.34V10.67H6.12V17.34H8.34ZM7.23 9.75A1.29 1.29 0 1 0 7.23 7.17A1.29 1.29 0 0 0 7.23 9.75ZM17.89 17.34V13.68C17.89 11.72 16.84 10.52 15.14 10.52C13.97 10.52 13.35 11.16 13.04 11.63V10.67H10.9C10.93 11.27 10.9 17.34 10.9 17.34H13.12V13.62C13.12 13.42 13.13 13.22 13.19 13.08C13.35 12.68 13.72 12.27 14.34 12.27C15.14 12.27 15.67 12.88 15.67 13.77V17.34H17.89Z" />
    </svg>
  );
}

/* =========================================================
   MAIN PORTFOLIO APPLICATION
   ========================================================= */
export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [activeDemo, setActiveDemo] = useState<
    "bpmn" | "cache" | "editor" | "grid" | "compound"
  >("bpmn");

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100 transition-colors">
      <header className="sticky top-0 z-30 backdrop-blur bg-white/80 dark:bg-slate-950/80 border-b border-slate-200 dark:border-slate-800 no-print">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <span className="font-bold tracking-tight text-indigo-600 dark:text-indigo-400">
            NSS<span className="text-slate-800 dark:text-slate-200">.dev</span>
          </span>
          <nav className="hidden sm:flex items-center gap-6 text-sm text-slate-600 dark:text-slate-300">
            <a href="#projects" className="hover:text-indigo-500">
              Interactive Demos
            </a>
            <a href="#experience" className="hover:text-indigo-500">
              Experience
            </a>
            <a href="#skills" className="hover:text-indigo-500">
              Tech Stack
            </a>
          </nav>
          <div className="flex items-center gap-2">
            <a
              href="/Naveen_Saini_Resume.pdf"
              download="Naveen_Saini_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition"
            >
              <Download className="w-3.5 h-3.5" /> Download Resume
            </a>
            <button
              type="button"
              aria-label="Toggle theme"
              onClick={() => setDarkMode((d) => !d)}
              className="p-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-10 space-y-14">
        <section className="space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-indigo-50 text-indigo-700 dark:bg-indigo-950/70 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800">
            <Sparkles className="w-3.5 h-3.5" /> Open to Technical Lead & Senior
            Frontend Roles
          </div>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            {PROFILE.name}
          </h1>
          <p className="text-lg sm:text-xl font-medium text-indigo-600 dark:text-indigo-400">
            {PROFILE.title}
          </p>
          <p className="max-w-2xl text-slate-600 dark:text-slate-300 leading-relaxed">
            {PROFILE.tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2 text-sm">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 text-white dark:bg-white dark:text-slate-900 font-medium hover:opacity-90"
            >
              <GitHubIcon className="w-4 h-4" /> GitHub (naveen1714)
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <LinkedInIcon className="w-4 h-4 text-sky-500" /> LinkedIn
            </a>
            <a
              href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <Phone className="w-4 h-4 text-emerald-500" /> {PROFILE.phone}
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 font-medium hover:bg-slate-100 dark:hover:bg-slate-900"
            >
              <Mail className="w-4 h-4 text-indigo-500" /> {PROFILE.email}
            </a>
            <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 text-xs">
              <MapPin className="w-3.5 h-3.5" /> {PROFILE.location}
            </span>
          </div>
        </section>

        <section id="projects" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Code2 className="w-6 h-6 text-indigo-500" /> Interactive
                Architecture Demos
              </h2>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Live, working enterprise patterns built directly into this
                portfolio.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 no-print">
              <button
                type="button"
                onClick={() => setActiveDemo("bpmn")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                  activeDemo === "bpmn"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                BPMN / Camunda Builder
              </button>
              <button
                type="button"
                onClick={() => setActiveDemo("cache")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                  activeDemo === "cache"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                API Cache & Abort
              </button>
              <button
                type="button"
                onClick={() => setActiveDemo("editor")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                  activeDemo === "editor"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                Rich-Text Studio
              </button>
              <button
                type="button"
                onClick={() => setActiveDemo("grid")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                  activeDemo === "grid"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                10k Virtualized Grid
              </button>
              <button
                type="button"
                onClick={() => setActiveDemo("compound")}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg border ${
                  activeDemo === "compound"
                    ? "bg-indigo-600 text-white border-indigo-600"
                    : "border-slate-300 dark:border-slate-700"
                }`}
              >
                Compound UI Kit
              </button>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 shadow-sm">
            {activeDemo === "bpmn" && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <h3 className="font-semibold">
                    1. Visual BPMN 2.0 / Camunda Custom Campaign Builder
                  </h3>
                  <span className="text-xs font-mono text-emerald-600 dark:text-emerald-400">
                    Drag & Drop Modeler • Dynamic BPMN XML • Token Simulator
                  </span>
                </div>
                <BpmnCampaignModelerDemo />
              </>
            )}

            {activeDemo === "cache" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">
                    2. Race-Condition Safe API & LRU Cache Inspector
                  </h3>
                  <span className="text-xs font-mono text-sky-600 dark:text-sky-400">
                    AbortController • Stale-Request Guard
                  </span>
                </div>
                <ApiCacheInspectorDemo />
              </>
            )}

            {activeDemo === "editor" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">
                    3. Rich-Text Template & Dynamic Variable Studio
                  </h3>
                  <a
                    href="https://github.com/naveen1714/rich-text-template-studio"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-indigo-500 hover:underline"
                  >
                    Source Repo <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <RichTextStudioDemo />
              </>
            )}

            {activeDemo === "grid" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">
                    4. Zero-Dependency 10,000-Row Virtualized Data Grid
                  </h3>
                  <a
                    href="https://github.com/naveen1714/react-virtualized-grid"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-indigo-500 hover:underline"
                  >
                    Source Repo <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <VirtualizedGridDemo />
              </>
            )}

            {activeDemo === "compound" && (
              <>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">
                    5. Compound Component UI Kit (Context Composition)
                  </h3>
                  <a
                    href="https://github.com/naveen1714/react-compound-ui-kit"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-indigo-500 hover:underline"
                  >
                    Source Repo <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <CompoundTabs defaultValue="pattern">
                  <div className="flex gap-2">
                    <CompoundTabTrigger
                      value="pattern"
                      label="Compound Pattern"
                    />
                    <CompoundTabTrigger value="ts" label="Strict TypeScript" />
                    <CompoundTabTrigger
                      value="perf"
                      label="Zero Prop Drilling"
                    />
                  </div>
                  <CompoundTabContent value="pattern">
                    Parent and child components share implicit state via React
                    Context, keeping consumer JSX clean and declarative.
                  </CompoundTabContent>
                  <CompoundTabContent value="ts">
                    Typed context boundaries prevent invalid child usage and
                    provide full autocomplete across component slots.
                  </CompoundTabContent>
                  <CompoundTabContent value="perf">
                    Only active tab panels mount in the DOM, keeping rendering
                    lightweight across complex dashboards.
                  </CompoundTabContent>
                </CompoundTabs>
              </>
            )}
          </div>
        </section>

        <section id="skills" className="space-y-5">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Layers className="w-6 h-6 text-indigo-500" /> Core Technical Stack
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Object.entries(SKILLS).map(([category, items]) => (
              <div
                key={category}
                className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-3"
              >
                <h3 className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                  <Zap className="w-4 h-4" /> {category}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {items.map((skill) => (
                    <span
                      key={skill}
                      className="px-2.5 py-1 text-xs rounded-md bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="experience" className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-5">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Briefcase className="w-6 h-6 text-indigo-500" /> Work Experience
            </h2>
            <div className="space-y-4">
              {EXPERIENCE.map((exp) => (
                <div
                  key={exp.company}
                  className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h3 className="font-bold text-base">{exp.role}</h3>
                    <span className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {exp.company} • {exp.location}
                  </p>
                  <ul className="space-y-1.5 pt-2 text-sm text-slate-600 dark:text-slate-300">
                    {exp.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-5">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-indigo-500" /> Education
            </h2>
            <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 space-y-2">
              <h3 className="font-bold text-base">
                B.Tech in Computer Science
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300">
                Vaish College of Engineering, MDU
              </p>
              <p className="text-xs font-mono text-indigo-600 dark:text-indigo-400">
                Graduated 2013
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 py-6 text-center text-xs text-slate-500 dark:text-slate-400">
        Built with React, TypeScript & Tailwind CSS • Naveen Saini
      </footer>
    </div>
  );
}
