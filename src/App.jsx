import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Layers,
  Users,
  Sparkles,
  Download,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  GripVertical,
  Eye,
  Sun,
  Moon,
  Monitor,
  Smartphone,
  CheckCircle2,
  Cloud,
  RefreshCw,
  Sliders,
  FileText,
  MessageSquare,
  Share2,
  Image as ImageIcon,
  Camera,
  PhoneCall,
  Lock,
  Briefcase,
  Search,
  Compass,
  Play,
  Send,
  X,
  Copy,
  Check,
  BookOpen,
  LayoutGrid,
} from "lucide-react";

const TEMPLATE_GROUPS = [
  { id: "all", label: "All Groups", icon: LayoutGrid },
  { id: "posts", label: "Post Templates", icon: Share2 },
  { id: "messages", label: "Message Templates", icon: MessageSquare },
  { id: "stories", label: "Stories & Instant", icon: Camera },
  { id: "workplace", label: "Workplace & Inbox", icon: Briefcase },
  { id: "calls-device", label: "Calls & Lock/Device", icon: PhoneCall },
  { id: "notes-media", label: "Notes & Media/Browser", icon: BookOpen },
];

const PLATFORM_TEMPLATES = [
  // Messaging
  { id: "imessage", name: "Apple Messages (iMessage)", category: "Messaging", group: "messages", layout: "chat", accent: "#0284C7" },
  { id: "messenger", name: "Facebook Messenger", category: "Messaging", group: "messages", layout: "chat", accent: "#0369A1" },
  { id: "ig-dm", name: "Instagram Direct Messages", category: "Messaging", group: "messages", layout: "ig-dm", accent: "#0EA5E9" },
  { id: "discord", name: "Discord", category: "Messaging", group: "messages", layout: "chat", accent: "#1D4ED8" },
  { id: "whatsapp", name: "WhatsApp", category: "Messaging", group: "messages", layout: "chat", accent: "#0F766E" },
  { id: "telegram", name: "Telegram", category: "Messaging", group: "messages", layout: "chat", accent: "#0284C7" },
  { id: "line", name: "LINE", category: "Messaging", group: "messages", layout: "chat", accent: "#0369A1" },
  { id: "kakaotalk", name: "KakaoTalk", category: "Messaging", group: "messages", layout: "chat", accent: "#0EA5E9" },
  { id: "viber", name: "Viber", category: "Messaging", group: "messages", layout: "chat", accent: "#1E40AF" },
  { id: "signal", name: "Signal", category: "Messaging", group: "messages", layout: "chat", accent: "#0369A1" },
  { id: "wechat", name: "WeChat", category: "Messaging", group: "messages", layout: "chat", accent: "#0F766E" },

  // Social Media
  { id: "x-social", name: "X (formerly Twitter)", category: "Social Media", group: "posts", layout: "post", accent: "#0F172A" },
  { id: "ig-post", name: "Instagram", category: "Social Media", group: "posts", layout: "ig-post", accent: "#0284C7" },
  { id: "ig-instant-feed", name: "Instagram Instant (Card)", category: "Social Media", group: "posts", layout: "ig-instant", accent: "#0369A1" },
  { id: "fb-post", name: "Facebook", category: "Social Media", group: "posts", layout: "post", accent: "#1D4ED8" },
  { id: "tiktok-feed", name: "TikTok", category: "Social Media", group: "posts", layout: "post", accent: "#0C4A6E" },
  { id: "threads", name: "Threads", category: "Social Media", group: "posts", layout: "post", accent: "#0F172A" },
  { id: "reddit", name: "Reddit", category: "Social Media", group: "posts", layout: "post", accent: "#0369A1" },
  { id: "tumblr", name: "Tumblr", category: "Social Media", group: "posts", layout: "post", accent: "#1E3A8A" },
  { id: "bluesky", name: "Bluesky", category: "Social Media", group: "posts", layout: "post", accent: "#0284C7" },
  { id: "pinterest", name: "Pinterest", category: "Social Media", group: "posts", layout: "post", accent: "#0C4A6E" },

  // Stories & Short Content
  { id: "ig-story", name: "Instagram Stories", category: "Stories & Short Content", group: "stories", layout: "ig-story", accent: "#0284C7" },
  { id: "ig-instant", name: "Instagram Instant", category: "Stories & Short Content", group: "stories", layout: "ig-instant", accent: "#38BDF8" },
  { id: "fb-story", name: "Facebook Stories", category: "Stories & Short Content", group: "stories", layout: "story", accent: "#1D4ED8" },
  { id: "tiktok-story", name: "TikTok Story", category: "Stories & Short Content", group: "stories", layout: "story", accent: "#0369A1" },
  { id: "snapchat-story", name: "Snapchat Stories", category: "Stories & Short Content", group: "stories", layout: "story", accent: "#0EA5E9" },
  { id: "bereal", name: "BeReal", category: "Stories & Short Content", group: "stories", layout: "story", accent: "#0F172A" },

  // Email & Workplace
  { id: "gmail", name: "Gmail", category: "Email & Workplace", group: "workplace", layout: "inbox", accent: "#0369A1" },
  { id: "outlook", name: "Outlook", category: "Email & Workplace", group: "workplace", layout: "inbox", accent: "#1D4ED8" },
  { id: "teams", name: "Microsoft Teams", category: "Email & Workplace", group: "workplace", layout: "workspace", accent: "#1E40AF" },
  { id: "slack", name: "Slack", category: "Email & Workplace", group: "workplace", layout: "workspace", accent: "#0284C7" },
  { id: "gchat", name: "Google Chat", category: "Email & Workplace", group: "workplace", layout: "workspace", accent: "#0EA5E9" },

  // Calls & Device Screens
  { id: "apple-phone", name: "Apple Phone", category: "Calls", group: "calls-device", layout: "call", accent: "#0284C7" },
  { id: "facetime", name: "FaceTime", category: "Calls", group: "calls-device", layout: "call", accent: "#0369A1" },
  { id: "discord-voice", name: "Discord Voice Call", category: "Calls", group: "calls-device", layout: "call", accent: "#1D4ED8" },
  { id: "discord-video", name: "Discord Video Call", category: "Calls", group: "calls-device", layout: "call", accent: "#1E40AF" },
  { id: "messenger-call", name: "Messenger Calls", category: "Calls", group: "calls-device", layout: "call", accent: "#0284C7" },
  { id: "whatsapp-call", name: "WhatsApp Calls", category: "Calls", group: "calls-device", layout: "call", accent: "#0F766E" },
  { id: "telegram-call", name: "Telegram Calls", category: "Calls", group: "calls-device", layout: "call", accent: "#0EA5E9" },
  { id: "ios-lock", name: "iPhone Lock Screen", category: "Device Screens", group: "calls-device", layout: "lock", accent: "#0C4A6E" },
  { id: "android-lock", name: "Android Lock Screen", category: "Device Screens", group: "calls-device", layout: "lock", accent: "#071936" },
  { id: "notif-center", name: "Notification Center", category: "Device Screens", group: "calls-device", layout: "lock", accent: "#0369A1" },
  { id: "dynamic-island", name: "Dynamic Island", category: "Device Screens", group: "calls-device", layout: "lock", accent: "#071936" },
  { id: "control-center", name: "Control Center", category: "Device Screens", group: "calls-device", layout: "lock", accent: "#0C4A6E" },

  // Productivity, Media & Browser
  { id: "apple-notes", name: "Apple Notes", category: "Productivity & Notes", group: "notes-media", layout: "note", accent: "#0284C7" },
  { id: "google-keep", name: "Google Keep", category: "Productivity & Notes", group: "notes-media", layout: "note", accent: "#0369A1" },
  { id: "notion", name: "Notion", category: "Productivity & Notes", group: "notes-media", layout: "note", accent: "#0F172A" },
  { id: "onenote", name: "Microsoft OneNote", category: "Productivity & Notes", group: "notes-media", layout: "note", accent: "#1E40AF" },
  { id: "sticky-notes", name: "Sticky Notes", category: "Productivity & Notes", group: "notes-media", layout: "note", accent: "#0284C7" },
  { id: "journal-pages", name: "Journal Pages", category: "Productivity & Notes", group: "notes-media", layout: "narration", accent: "#0C4A6E" },
  { id: "spotify", name: "Spotify Now Playing", category: "Media", group: "notes-media", layout: "media", accent: "#0369A1" },
  { id: "apple-music", name: "Apple Music", category: "Media", group: "notes-media", layout: "media", accent: "#0284C7" },
  { id: "youtube", name: "YouTube", category: "Media", group: "notes-media", layout: "media", accent: "#0C4A6E" },
  { id: "tiktok-live", name: "TikTok Live", category: "Media", group: "notes-media", layout: "live", accent: "#071936" },
  { id: "ig-live", name: "Instagram Live", category: "Media", group: "notes-media", layout: "ig-live", accent: "#0284C7" },
  { id: "google-search", name: "Google Search", category: "Browser & Search", group: "notes-media", layout: "browser", accent: "#0284C7" },
  { id: "safari", name: "Safari", category: "Browser & Search", group: "notes-media", layout: "browser", accent: "#0369A1" },
  { id: "chrome", name: "Chrome", category: "Browser & Search", group: "notes-media", layout: "browser", accent: "#1D4ED8" },
];

const AU_EXAMPLES = [
  {
    id: "ex-post-ig-instant",
    type: "Post Template Example",
    group: "posts",
    title: "Instagram Instant — Late Night Studio",
    templateId: "ig-instant",
    data: {
      handle: "@nadia.atelier",
      statusLine: "Instant Capture · 11:48 PM · Harbor Pier",
      caption: "Two hours left before the morning ferry. Unfiltered frames from the night shift.",
      likesCount: "4,820",
      timestamp: "11:48 PM",
      instantNumber: "INSTANT #042",
      instantFlash: true,
      messages: [
        { id: "m1", senderId: "c1", text: "Just snapped this before packing the camera bag.", time: "11:48 PM" },
        { id: "m2", senderId: "c2", text: "The dock lights look unreal tonight. Are you heading back soon?", time: "11:49 PM" },
      ],
    },
  },
  {
    id: "ex-post-ig-feed",
    type: "Post Template Example",
    group: "posts",
    title: "Instagram Post — Architecture Exhibition",
    templateId: "ig-post",
    data: {
      handle: "@marcus.arch",
      statusLine: "North Wing Pavilion · Gallery Opening",
      caption: "Final walkthrough of the glass-and-steel pavilion before doors open tomorrow morning.",
      likesCount: "12,940",
      timestamp: "6:15 PM",
      instantNumber: "INSTANT #019",
      instantFlash: false,
      messages: [
        { id: "m1", senderId: "c2", text: "The lighting on the west wall came out clean.", time: "6:16 PM" },
        { id: "m2", senderId: "c1", text: "Thanks—took three test runs to get the reflection right.", time: "6:18 PM" },
      ],
    },
  },
  {
    id: "ex-post-x",
    type: "Post Template Example",
    group: "posts",
    title: "X Post — Midnight Dispatch",
    templateId: "x-social",
    data: {
      handle: "@devon.k",
      statusLine: "Public Dispatch · Verified Studio",
      caption: "Some plans change quietly between midnight and sunrise. Drafts for Act II are finally locked.",
      likesCount: "8,315",
      timestamp: "12:04 AM",
      instantNumber: "INSTANT #088",
      instantFlash: false,
      messages: [
        { id: "m1", senderId: "c1", text: "Chapter notes are synced to the shared folder.", time: "12:05 AM" },
      ],
    },
  },
  {
    id: "ex-msg-ig-dm",
    type: "Message Template Example",
    group: "messages",
    title: "Instagram DM — Missed Train Check-In",
    templateId: "ig-dm",
    data: {
      handle: "@claire.v",
      statusLine: "Active now · Direct Thread",
      caption: "Direct conversation log",
      likesCount: "Seen",
      timestamp: "9:32 PM",
      instantNumber: "INSTANT #012",
      instantFlash: false,
      messages: [
        { id: "m1", senderId: "c2", text: "Did you catch the 9:25 express or are you waiting for the next one?", time: "9:26 PM" },
        { id: "m2", senderId: "c1", text: "Missed it by thirty seconds. Grabbing coffee at the station while I wait.", time: "9:27 PM" },
        { id: "m3", senderId: "c2", text: "Stay near the bright entrance. I'll call when I'm outside.", time: "9:28 PM" },
      ],
    },
  },
  {
    id: "ex-msg-imessage",
    type: "Message Template Example",
    group: "messages",
    title: "iMessage — Rooftop Keys & Rehearsal",
    templateId: "imessage",
    data: {
      handle: "@ethan.m",
      statusLine: "iMessage · Delivered",
      caption: "Encrypted thread",
      likesCount: "Delivered",
      timestamp: "4:12 PM",
      instantNumber: "INSTANT #055",
      instantFlash: false,
      messages: [
        { id: "m1", senderId: "c1", text: "Left the studio key under the planter on the fourth floor.", time: "4:10 PM" },
        { id: "m2", senderId: "c2", text: "Got it. Setting up the monitors before the rest of the band arrives.", time: "4:12 PM" },
      ],
    },
  },
  {
    id: "ex-msg-discord",
    type: "Message Template Example",
    group: "messages",
    title: "Discord — Campaign Briefing Channel",
    templateId: "discord",
    data: {
      handle: "#mission-briefing",
      statusLine: "Channel Topic · Sector 04 Timeline",
      caption: "Squad coordination thread",
      likesCount: "14 online",
      timestamp: "8:05 PM",
      instantNumber: "INSTANT #104",
      instantFlash: false,
      messages: [
        { id: "m1", senderId: "c2", text: "Route map is updated with the detour past the old bridge.", time: "8:02 PM" },
        { id: "m2", senderId: "c1", text: "Confirmed. Checking radio range at 8:30 sharp.", time: "8:05 PM" },
      ],
    },
  },
];

const INITIAL_CAST = [
  { id: "c1", name: "Nadia Vance", role: "Lead / POV", initials: "NV", color: "#0284C7" },
  { id: "c2", name: "Julian Mercer", role: "Counterpart", initials: "JM", color: "#1E3A8A" },
  { id: "c3", name: "Sora Takahashi", role: "Supporting", initials: "ST", color: "#0369A1" },
];

const INITIAL_BLOCKS = [
  { id: "b1", kind: "narration", title: "Scene Context", body: "Rain taps against the studio window as the late shift wraps up." },
  { id: "b2", kind: "note", title: "Production Beat", body: "Establish quiet tension before the arrival update." },
  { id: "b3", kind: "profile", title: "POV Character Card", body: "Nadia Vance — Archivist & Night Photographer" },
];

export default function App() {
  const [selectedGroup, setSelectedGroup] = useState("all");
  const [selectedTemplateId, setSelectedTemplateId] = useState("ig-instant");
  const [activeTab, setActiveTab] = useState("templates"); // templates | cast | blocks | stage
  const [appearanceMode, setAppearanceMode] = useState("navy-glass"); // navy-glass | crisp-white | dark-navy
  const [deviceFrame, setDeviceFrame] = useState("mobile"); // mobile | desktop
  const [enable3DStage, setEnable3DStage] = useState(true);
  const [tiltPointer, setTiltPointer] = useState({ x: 0, y: 0 });
  const [syncStatus, setSyncStatus] = useState("Synced");
  const [lastSaved, setLastSaved] = useState("Just now");
  const [showExportModal, setShowExportModal] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);

  const [cast, setCast] = useState(INITIAL_CAST);
  const [activeSenderId, setActiveSenderId] = useState("c1");
  const [newCastName, setNewCastName] = useState("");
  const [newCastRole, setNewCastRole] = useState("");

  const [blocks, setBlocks] = useState(INITIAL_BLOCKS);
  const [draggedBlockId, setDraggedBlockId] = useState(null);

  const [sceneData, setSceneData] = useState({
    handle: "@nadia.atelier",
    statusLine: "Instant Capture · 11:48 PM · Harbor Pier",
    caption: "Two hours left before the morning ferry. Unfiltered frames from the night shift.",
    likesCount: "4,820",
    timestamp: "11:48 PM",
    instantNumber: "INSTANT #042",
    instantFlash: true,
    messages: [
      { id: "m1", senderId: "c1", text: "Just snapped this before packing the camera bag.", time: "11:48 PM" },
      { id: "m2", senderId: "c2", text: "The dock lights look unreal tonight. Are you heading back soon?", time: "11:49 PM" },
    ],
  });

  const [draftMessage, setDraftMessage] = useState("");
  const canvasRef = useRef(null);

  const activeTemplate = useMemo(
    () => PLATFORM_TEMPLATES.find((t) => t.id === selectedTemplateId) || PLATFORM_TEMPLATES[0],
    [selectedTemplateId]
  );

  const filteredTemplates = useMemo(() => {
    if (selectedGroup === "all") return PLATFORM_TEMPLATES;
    return PLATFORM_TEMPLATES.filter((t) => t.group === selectedGroup);
  }, [selectedGroup]);

  const postExamples = useMemo(() => AU_EXAMPLES.filter((ex) => ex.group === "posts"), []);
  const messageExamples = useMemo(() => AU_EXAMPLES.filter((ex) => ex.group === "messages"), []);

  // Auto-save & cloud sync simulation
  useEffect(() => {
    setSyncStatus("Saving");
    const saveTimer = setTimeout(() => {
      const now = new Date();
      setLastSaved(now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }));
      setSyncStatus("Synced");
    }, 450);
    return () => clearTimeout(saveTimer);
  }, [sceneData, cast, blocks, selectedTemplateId, appearanceMode]);

  // Interactive 3D lighting canvas
  useEffect(() => {
    if (!enable3DStage) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId;
    let t = 0;

    const render = () => {
      t += 0.012;
      const w = (canvas.width = canvas.offsetWidth || 800);
      const h = (canvas.height = canvas.offsetHeight || 600);

      ctx.clearRect(0, 0, w, h);

      const cx = w * (0.5 + tiltPointer.x * 0.25);
      const cy = h * (0.45 + tiltPointer.y * 0.25);

      const grad1 = ctx.createRadialGradient(cx, cy, 20, cx, cy, Math.max(w, h) * 0.65);
      grad1.addColorStop(0, "rgba(56, 189, 248, 0.26)");
      grad1.addColorStop(0.45, "rgba(14, 165, 233, 0.11)");
      grad1.addColorStop(1, "rgba(7, 25, 54, 0)");
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, w, h);

      // Perspective light beams & glass facets
      ctx.save();
      ctx.translate(w / 2, h / 2);
      for (let i = 0; i < 5; i++) {
        const angle = i * 0.65 + Math.sin(t + i) * 0.08 + tiltPointer.x * 0.18;
        ctx.save();
        ctx.rotate(angle);
        const beamGrad = ctx.createLinearGradient(0, -180, 0, 180);
        beamGrad.addColorStop(0, "rgba(255, 255, 255, 0)");
        beamGrad.addColorStop(0.5, "rgba(125, 211, 252, 0.07)");
        beamGrad.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = beamGrad;
        ctx.fillRect(-w * 0.6, -24 - i * 4, w * 1.2, 48 + i * 8);
        ctx.restore();
      }
      ctx.restore();

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [enable3DStage, tiltPointer]);

  const handleMouseMoveStage = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setTiltPointer({ x: nx, y: ny });
  };

  const applyTemplate = (tpl) => {
    setSelectedTemplateId(tpl.id);
    setSceneData((prev) => ({
      ...prev,
      statusLine: `${tpl.name} · ${tpl.category}`,
    }));
  };

  const loadExample = (example) => {
    setSelectedTemplateId(example.templateId);
    setSceneData({
      ...example.data,
      messages: example.data.messages.map((m) => ({ ...m })),
    });
  };

  const addCastMember = (e) => {
    e.preventDefault();
    if (!newCastName.trim()) return;
    const parts = newCastName.trim().split(/\s+/);
    const initials = parts.map((p) => p[0]?.toUpperCase() || "").join("").slice(0, 2) || "AU";
    const palette = ["#0284C7", "#1E3A8A", "#0369A1", "#0F172A", "#0EA5E9"];
    const member = {
      id: `c-${Date.now()}`,
      name: newCastName.trim(),
      role: newCastRole.trim() || "Cast Member",
      initials,
      color: palette[cast.length % palette.length],
    };
    setCast((prev) => [...prev, member]);
    setActiveSenderId(member.id);
    setNewCastName("");
    setNewCastRole("");
  };

  const removeCastMember = (id) => {
    if (cast.length <= 1) return;
    const next = cast.filter((c) => c.id !== id);
    setCast(next);
    if (activeSenderId === id) setActiveSenderId(next[0].id);
  };

  const addBlock = (kind) => {
    const titles = {
      narration: "Narration Passage",
      note: "Story Note",
      profile: "Character Profile",
    };
    const bodies = {
      narration: "Describe setting, atmosphere, or off-screen transition.",
      note: "Director note, timeline reminder, or alternate branch idea.",
      profile: "Character bio, role, or relationship context.",
    };
    setBlocks((prev) => [
      ...prev,
      {
        id: `b-${Date.now()}`,
        kind,
        title: titles[kind] || "Story Block",
        body: bodies[kind] || "Edit block content.",
      },
    ]);
  };

  const updateBlock = (id, field, value) => {
    setBlocks((prev) => prev.map((b) => (b.id === id ? { ...b, [field]: value } : b)));
  };

  const deleteBlock = (id) => {
    setBlocks((prev) => prev.filter((b) => b.id !== id));
  };

  const moveBlock = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= blocks.length) return;
    const copy = [...blocks];
    const [item] = copy.splice(index, 1);
    copy.splice(target, 0, item);
    setBlocks(copy);
  };

  const handleDropBlock = (targetId) => {
    if (!draggedBlockId || draggedBlockId === targetId) return;
    const fromIdx = blocks.findIndex((b) => b.id === draggedBlockId);
    const toIdx = blocks.findIndex((b) => b.id === targetId);
    if (fromIdx === -1 || toIdx === -1) return;
    const copy = [...blocks];
    const [moved] = copy.splice(fromIdx, 1);
    copy.splice(toIdx, 0, moved);
    setBlocks(copy);
    setDraggedBlockId(null);
  };

  const sendMessage = (e) => {
    e.preventDefault();
    if (!draftMessage.trim()) return;
    setSceneData((prev) => ({
      ...prev,
      messages: [
        ...prev.messages,
        {
          id: `msg-${Date.now()}`,
          senderId: activeSenderId,
          text: draftMessage.trim(),
          time: prev.timestamp || "Now",
        },
      ],
    }));
    setDraftMessage("");
  };

  const deleteMessage = (msgId) => {
    setSceneData((prev) => ({
      ...prev,
      messages: prev.messages.filter((m) => m.id !== msgId),
    }));
  };

  const getSender = (senderId) => cast.find((c) => c.id === senderId) || cast[0];

  const exportPayload = useMemo(
    () =>
      JSON.stringify(
        {
          studio: "AUVERSE Studio",
          template: activeTemplate,
          appearanceMode,
          sceneData,
          cast,
          blocks,
        },
        null,
        2
      ),
    [activeTemplate, appearanceMode, sceneData, cast, blocks]
  );

  const downloadSvgExport = () => {
    const safeTitle = `${activeTemplate.name} — ${sceneData.handle}`
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    const safeCaption = sceneData.caption
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");

    const svgContent = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
  <defs>
    <linearGradient id="navyBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#071936"/>
      <stop offset="100%" stop-color="#0F2C59"/>
    </linearGradient>
  </defs>
  <rect width="900" height="600" rx="28" fill="url(#navyBg)"/>
  <rect x="48" y="48" width="804" height="504" rx="22" fill="#FFFFFF" fill-opacity="0.96"/>
  <text x="84" y="106" font-family="Inter, sans-serif" font-size="14" font-weight="700" fill="#0284C7" letter-spacing="1.5">AUVERSE STUDIO EXPORT</text>
  <text x="84" y="144" font-family="Inter, sans-serif" font-size="26" font-weight="700" fill="#071936">${safeTitle}</text>
  <line x1="84" y1="170" x2="816" y2="170" stroke="#CBD5E1" stroke-width="1.5"/>
  <text x="84" y="216" font-family="Inter, sans-serif" font-size="18" fill="#0F172A">${safeCaption}</text>
</svg>`;
    const blob = new Blob([svgContent], { type: "image/svg+xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `auverse-${activeTemplate.id}.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const downloadJsonExport = () => {
    const blob = new Blob([exportPayload], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `auverse-${activeTemplate.id}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const copyJsonPayload = () => {
    navigator.clipboard?.writeText(exportPayload);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 1800);
  };

  const shellTone =
    appearanceMode === "crisp-white"
      ? "bg-slate-50 text-slate-900"
      : appearanceMode === "dark-navy"
      ? "bg-[#040E1F] text-white"
      : "bg-gradient-to-br from-[#071936] via-[#0B2247] to-[#071936] text-white";

  const glassCardClass =
    appearanceMode === "crisp-white"
      ? "bg-white/85 border border-sky-900/15 text-slate-900 shadow-lg shadow-sky-950/5 backdrop-blur-xl"
      : "bg-white/10 border border-white/20 text-white shadow-2xl shadow-black/30 backdrop-blur-xl";

  return (
    <div
      onMouseMove={handleMouseMoveStage}
      className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${shellTone}`}
    >
      {/* Live 3D Lighting & Perspective Backdrop */}
      {enable3DStage && (
        <canvas
          ref={canvasRef}
          className="pointer-events-none fixed inset-0 w-full h-full z-0"
        />
      )}

      {/* Top Glass Header Bar */}
      <header className="sticky top-0 z-30 border-b border-sky-300/20 bg-[#071936]/80 backdrop-blur-2xl text-white">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-400 to-sky-700 flex items-center justify-center shadow-md shadow-sky-500/20 border border-white/25 shrink-0">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-semibold tracking-tight text-base sm:text-lg truncate">
                  AUVERSE Studio
                </span>
                <span className="hidden md:inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-medium bg-sky-400/15 text-sky-200 border border-sky-300/25">
                  Navy Glass Edition
                </span>
              </div>
              <p className="text-[11px] text-sky-200/75 truncate">
                {activeTemplate.category} · {activeTemplate.name}
              </p>
            </div>
          </div>

          {/* Sync, Appearance & Export Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-xs text-sky-100">
              {syncStatus === "Saving" ? (
                <RefreshCw className="w-3.5 h-3.5 text-sky-300 animate-spin" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-300" />
              )}
              <span>{syncStatus}</span>
              <span className="text-sky-300/60">·</span>
              <Cloud className="w-3.5 h-3.5 text-sky-300" />
              <span>{lastSaved}</span>
            </div>

            <div className="flex items-center rounded-xl bg-white/10 border border-white/15 p-0.5">
              <button
                type="button"
                onClick={() => setAppearanceMode("navy-glass")}
                title="Navy Glass"
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  appearanceMode === "navy-glass"
                    ? "bg-sky-400 text-[#071936]"
                    : "text-sky-100 hover:bg-white/10"
                }`}
              >
                Glass
              </button>
              <button
                type="button"
                onClick={() => setAppearanceMode("crisp-white")}
                title="Crisp White"
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition ${
                  appearanceMode === "crisp-white"
                    ? "bg-white text-[#071936]"
                    : "text-sky-100 hover:bg-white/10"
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">White</span>
              </button>
              <button
                type="button"
                onClick={() => setAppearanceMode("dark-navy")}
                title="Deep Navy"
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 transition ${
                  appearanceMode === "dark-navy"
                    ? "bg-sky-500 text-white"
                    : "text-sky-100 hover:bg-white/10"
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Navy</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowExportModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#071936] font-semibold text-xs sm:text-sm shadow-lg shadow-sky-500/20 transition"
            >
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Studio Workspace */}
      <main className="relative z-10 max-w-[1600px] mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Control Column: Grouped Templates, Examples, Cast & Blocks */}
        <section className={`lg:col-span-5 rounded-2xl p-4 sm:p-5 ${glassCardClass}`}>
          {/* Primary Sidebar Tabs */}
          <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#071936]/60 border border-white/15 mb-5">
            {[
              { id: "templates", label: "Templates", icon: LayoutGrid },
              { id: "cast", label: "Cast", icon: Users },
              { id: "blocks", label: "Story Blocks", icon: FileText },
              { id: "stage", label: "3D & Frame", icon: Sliders },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center justify-center gap-1.5 py-2 px-2 rounded-lg text-xs font-medium transition ${
                    active
                      ? "bg-white text-[#071936] shadow-sm"
                      : "text-sky-100 hover:bg-white/10"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === "templates" && (
            <div className="space-y-5">
              {/* Grouped Category Filter */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h2 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                    Template Groups
                  </h2>
                  <span className="text-[11px] opacity-75">
                    {filteredTemplates.length} templates
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TEMPLATE_GROUPS.map((grp) => {
                    const Icon = grp.icon;
                    const active = selectedGroup === grp.id;
                    return (
                      <button
                        key={grp.id}
                        type="button"
                        onClick={() => setSelectedGroup(grp.id)}
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition ${
                          active
                            ? "bg-sky-400 text-[#071936] border-sky-300"
                            : appearanceMode === "crisp-white"
                            ? "bg-slate-100 text-slate-700 border-slate-200 hover:bg-sky-50"
                            : "bg-white/5 text-sky-100 border-white/15 hover:bg-white/10"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        <span>{grp.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ready-Made AU Examples: Post Templates & Message Templates */}
              <div className="rounded-xl p-3.5 border border-sky-400/25 bg-[#071936]/45 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-sky-300" />
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                      Ready-Made AU Examples
                    </h3>
                  </div>
                  <span className="text-[11px] text-sky-300/80">Click to load</span>
                </div>

                <div className="space-y-2">
                  <div className="text-[11px] font-semibold text-sky-300">
                    Example — Post Templates
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {postExamples.map((ex) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => loadExample(ex)}
                        className="w-full text-left px-3 py-2 rounded-lg bg-white/10 hover:bg-sky-400/20 border border-white/10 flex items-center justify-between gap-2 transition"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-white truncate">{ex.title}</div>
                          <div className="text-[11px] text-sky-200/75 truncate">{ex.data.handle}</div>
                        </div>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-sky-400/20 text-sky-200 shrink-0">
                          Load Post
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div className="text-[11px] font-semibold text-sky-300">
                    Example — Message Templates
                  </div>
                  <div className="grid grid-cols-1 gap-1.5">
                    {messageExamples.map((ex) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => loadExample(ex)}
                        className="w-full text-left px-3 py-2 rounded-lg bg-white/10 hover:bg-sky-400/20 border border-white/10 flex items-center justify-between gap-2 transition"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-medium text-white truncate">{ex.title}</div>
                          <div className="text-[11px] text-sky-200/75 truncate">
                            {ex.data.messages.length} messages · {ex.data.handle}
                          </div>
                        </div>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-sky-400/20 text-sky-200 shrink-0">
                          Load Chat
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Platform Templates List */}
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300 mb-2">
                  Platform Templates
                </h3>
                <div className="max-h-[290px] overflow-y-auto pr-1 space-y-1.5">
                  {filteredTemplates.map((tpl) => {
                    const isSelected = tpl.id === selectedTemplateId;
                    const matchingExample = AU_EXAMPLES.find((e) => e.templateId === tpl.id);
                    return (
                      <div
                        key={tpl.id}
                        className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border transition ${
                          isSelected
                            ? "bg-sky-400/20 border-sky-300"
                            : appearanceMode === "crisp-white"
                            ? "bg-white border-slate-200 hover:border-sky-400"
                            : "bg-white/5 border-white/10 hover:bg-white/10"
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => applyTemplate(tpl)}
                          className="flex-1 text-left min-w-0"
                        >
                          <div className="text-xs sm:text-sm font-semibold truncate">{tpl.name}</div>
                          <div className="text-[11px] opacity-75 truncate">{tpl.category}</div>
                        </button>
                        {matchingExample && (
                          <button
                            type="button"
                            onClick={() => loadExample(matchingExample)}
                            className="text-[11px] font-medium px-2 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/35 text-sky-200 border border-sky-300/25 shrink-0 transition"
                          >
                            Example
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activeTab === "cast" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Character Cast ({cast.length})
                </h3>
                <span className="text-[11px] opacity-75">Active speaker sets sent side</span>
              </div>

              <form onSubmit={addCastMember} className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <input
                  type="text"
                  value={newCastName}
                  onChange={(e) => setNewCastName(e.target.value)}
                  placeholder="Character name"
                  className="px-3 py-2 rounded-xl text-xs bg-white/10 border border-white/20 text-white placeholder:text-sky-200/50 focus:outline-none focus:border-sky-300"
                />
                <input
                  type="text"
                  value={newCastRole}
                  onChange={(e) => setNewCastRole(e.target.value)}
                  placeholder="Role or alias"
                  className="px-3 py-2 rounded-xl text-xs bg-white/10 border border-white/20 text-white placeholder:text-sky-200/50 focus:outline-none focus:border-sky-300"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#071936] font-semibold text-xs transition"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Cast</span>
                </button>
              </form>

              <div className="space-y-2">
                {cast.map((member) => {
                  const isActive = member.id === activeSenderId;
                  return (
                    <div
                      key={member.id}
                      className={`flex items-center justify-between gap-3 p-3 rounded-xl border transition ${
                        isActive
                          ? "bg-sky-400/20 border-sky-300"
                          : "bg-white/5 border-white/15"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveSenderId(member.id)}
                        className="flex items-center gap-3 text-left flex-1 min-w-0"
                      >
                        <div
                          className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0 border border-white/25"
                          style={{ backgroundColor: member.color }}
                        >
                          {member.initials}
                        </div>
                        <div className="min-w-0">
                          <div className="text-sm font-semibold truncate">{member.name}</div>
                          <div className="text-xs opacity-75 truncate">{member.role}</div>
                        </div>
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setActiveSenderId(member.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold ${
                            isActive
                              ? "bg-sky-400 text-[#071936]"
                              : "bg-white/10 text-sky-100 hover:bg-white/20"
                          }`}
                        >
                          {isActive ? "Active" : "Select"}
                        </button>
                        {cast.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeCastMember(member.id)}
                            aria-label={`Remove ${member.name}`}
                            className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/20 text-sky-200 hover:text-red-200 transition"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {activeTab === "blocks" && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Drag & Drop Story Blocks
                </h3>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => addBlock("narration")}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 border border-white/15"
                  >
                    + Narration
                  </button>
                  <button
                    type="button"
                    onClick={() => addBlock("note")}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 border border-white/15"
                  >
                    + Note
                  </button>
                  <button
                    type="button"
                    onClick={() => addBlock("profile")}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium bg-white/10 hover:bg-white/20 border border-white/15"
                  >
                    + Profile
                  </button>
                </div>
              </div>

              <div className="space-y-2.5">
                {blocks.map((block, idx) => (
                  <div
                    key={block.id}
                    draggable
                    onDragStart={() => setDraggedBlockId(block.id)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => handleDropBlock(block.id)}
                    className="p-3 rounded-xl bg-white/10 border border-white/15 space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <GripVertical className="w-4 h-4 text-sky-300 cursor-grab shrink-0" />
                        <span className="text-[11px] font-semibold uppercase px-2 py-0.5 rounded bg-sky-400/20 text-sky-200">
                          {block.kind}
                        </span>
                        <input
                          type="text"
                          value={block.title}
                          onChange={(e) => updateBlock(block.id, "title", e.target.value)}
                          className="bg-transparent text-xs font-semibold text-white flex-1 min-w-0 focus:outline-none border-b border-transparent focus:border-sky-300"
                        />
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => moveBlock(idx, -1)}
                          disabled={idx === 0}
                          className="p-1 rounded hover:bg-white/10 disabled:opacity-30"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveBlock(idx, 1)}
                          disabled={idx === blocks.length - 1}
                          className="p-1 rounded hover:bg-white/10 disabled:opacity-30"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteBlock(block.id)}
                          className="p-1 rounded hover:bg-red-500/20 text-sky-200"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                    <textarea
                      rows={2}
                      value={block.body}
                      onChange={(e) => updateBlock(block.id, "body", e.target.value)}
                      className="w-full rounded-lg bg-[#071936]/50 border border-white/10 px-2.5 py-1.5 text-xs text-sky-50 focus:outline-none focus:border-sky-300"
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === "stage" && (
            <div className="space-y-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-300">
                Viewport & 3D Lighting
              </h3>

              <div className="flex items-center justify-between p-3 rounded-xl bg-white/10 border border-white/15">
                <div>
                  <div className="text-xs font-semibold">3D Glass Lighting Stage</div>
                  <div className="text-[11px] opacity-75">Cursor-reactive navy & light-blue beams</div>
                </div>
                <button
                  type="button"
                  onClick={() => setEnable3DStage((v) => !v)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    enable3DStage ? "bg-sky-400 text-[#071936]" : "bg-white/10 text-white"
                  }`}
                >
                  {enable3DStage ? "Enabled" : "Off"}
                </button>
              </div>

              <div className="p-3 rounded-xl bg-white/10 border border-white/15 space-y-2">
                <div className="text-xs font-semibold">Preview Frame Mode</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeviceFrame("mobile")}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold border ${
                      deviceFrame === "mobile"
                        ? "bg-sky-400 text-[#071936] border-sky-300"
                        : "bg-white/5 text-white border-white/15"
                    }`}
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Mobile Frame</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeviceFrame("desktop")}
                    className={`flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-semibold border ${
                      deviceFrame === "desktop"
                        ? "bg-sky-400 text-[#071936] border-sky-300"
                        : "bg-white/5 text-white border-white/15"
                    }`}
                  >
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Desktop Frame</span>
                  </button>
                </div>
              </div>

              {/* Editable Template Metadata */}
              <div className="p-3 rounded-xl bg-white/10 border border-white/15 space-y-2.5">
                <div className="text-xs font-semibold">Active Scene Details</div>
                <label className="block text-[11px] opacity-80">
                  Handle / Title
                  <input
                    type="text"
                    value={sceneData.handle}
                    onChange={(e) => setSceneData((d) => ({ ...d, handle: e.target.value }))}
                    className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#071936]/60 border border-white/15 text-xs text-white"
                  />
                </label>
                <label className="block text-[11px] opacity-80">
                  Status / Location Line
                  <input
                    type="text"
                    value={sceneData.statusLine}
                    onChange={(e) => setSceneData((d) => ({ ...d, statusLine: e.target.value }))}
                    className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#071936]/60 border border-white/15 text-xs text-white"
                  />
                </label>
                <label className="block text-[11px] opacity-80">
                  Caption / Headline
                  <textarea
                    rows={2}
                    value={sceneData.caption}
                    onChange={(e) => setSceneData((d) => ({ ...d, caption: e.target.value }))}
                    className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#071936]/60 border border-white/15 text-xs text-white"
                  />
                </label>
                <div className="grid grid-cols-2 gap-2">
                  <label className="block text-[11px] opacity-80">
                    Likes / Metrics
                    <input
                      type="text"
                      value={sceneData.likesCount}
                      onChange={(e) => setSceneData((d) => ({ ...d, likesCount: e.target.value }))}
                      className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#071936]/60 border border-white/15 text-xs text-white"
                    />
                  </label>
                  <label className="block text-[11px] opacity-80">
                    Timestamp
                    <input
                      type="text"
                      value={sceneData.timestamp}
                      onChange={(e) => setSceneData((d) => ({ ...d, timestamp: e.target.value }))}
                      className="mt-1 w-full px-3 py-1.5 rounded-lg bg-[#071936]/60 border border-white/15 text-xs text-white"
                    />
                  </label>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Right Preview & Interactive Editor Column */}
        <section className="lg:col-span-7 flex flex-col items-center gap-5">
          {/* Quick Example Switcher Strip */}
          <div className={`w-full rounded-2xl p-3 flex flex-wrap items-center justify-between gap-2 ${glassCardClass}`}>
            <div className="flex items-center gap-2 text-xs font-medium">
              <Eye className="w-4 h-4 text-sky-300" />
              <span>Live Preview:</span>
              <span className="font-semibold text-sky-300">{activeTemplate.name}</span>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => loadExample(AU_EXAMPLES[0])}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-sky-400/20 hover:bg-sky-400/30 text-sky-200 border border-sky-300/25 transition"
              >
                IG Instant Example
              </button>
              <button
                type="button"
                onClick={() => loadExample(AU_EXAMPLES[1])}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition"
              >
                IG Post Example
              </button>
              <button
                type="button"
                onClick={() => loadExample(AU_EXAMPLES[3])}
                className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/15 transition"
              >
                IG DM Example
              </button>
            </div>
          </div>

          {/* Interactive Template Frame */}
          <motion.div
            layout
            style={{
              transform: enable3DStage
                ? `perspective(1200px) rotateY(${tiltPointer.x * 2.5}deg) rotateX(${-tiltPointer.y * 2.5}deg)`
                : "none",
            }}
            className={`transition-transform duration-150 w-full ${
              deviceFrame === "mobile" ? "max-w-[430px]" : "max-w-[780px]"
            } rounded-[30px] p-4 sm:p-5 bg-white text-slate-900 border-2 border-sky-200/80 shadow-2xl shadow-sky-950/50`}
          >
            {/* Template Header Bar */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200">
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                  style={{ backgroundColor: activeTemplate.accent }}
                >
                  {getSender(activeSenderId)?.initials || "AU"}
                </div>
                <div className="min-w-0">
                  <input
                    type="text"
                    value={sceneData.handle}
                    onChange={(e) => setSceneData((d) => ({ ...d, handle: e.target.value }))}
                    className="font-bold text-sm text-slate-900 bg-transparent focus:outline-none focus:bg-sky-50 rounded px-1 -ml-1 w-full"
                  />
                  <input
                    type="text"
                    value={sceneData.statusLine}
                    onChange={(e) => setSceneData((d) => ({ ...d, statusLine: e.target.value }))}
                    className="text-[11px] text-slate-500 bg-transparent focus:outline-none focus:bg-sky-50 rounded px-1 -ml-1 w-full"
                  />
                </div>
              </div>
              <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-sky-50 text-sky-800 border border-sky-200 shrink-0">
                {activeTemplate.name}
              </span>
            </div>

            {/* Instagram Instant Dedicated Frame */}
            {activeTemplate.layout === "ig-instant" && (
              <div className="mb-4 rounded-2xl overflow-hidden border border-sky-200 bg-gradient-to-br from-[#071936] via-[#0F2C59] to-[#0284C7] text-white p-4 space-y-3">
                <div className="flex items-center justify-between text-[11px] font-semibold tracking-wider uppercase text-sky-200">
                  <span className="flex items-center gap-1.5">
                    <Camera className="w-3.5 h-3.5 text-sky-300" />
                    <input
                      type="text"
                      value={sceneData.instantNumber}
                      onChange={(e) =>
                        setSceneData((d) => ({ ...d, instantNumber: e.target.value }))
                      }
                      className="bg-transparent text-sky-200 font-semibold w-28 focus:outline-none border-b border-sky-300/40"
                    />
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setSceneData((d) => ({ ...d, instantFlash: !d.instantFlash }))
                    }
                    className="px-2 py-0.5 rounded bg-white/15 hover:bg-white/25 text-[10px]"
                  >
                    Flash: {sceneData.instantFlash ? "ON" : "OFF"}
                  </button>
                </div>

                <div className="rounded-xl bg-white/10 border border-white/20 p-5 min-h-[150px] flex flex-col justify-between backdrop-blur-md">
                  <div className="flex items-center justify-between text-xs text-sky-100">
                    <span>{sceneData.handle}</span>
                    <span>{sceneData.timestamp}</span>
                  </div>
                  <textarea
                    rows={2}
                    value={sceneData.caption}
                    onChange={(e) => setSceneData((d) => ({ ...d, caption: e.target.value }))}
                    className="mt-3 w-full bg-transparent text-white text-sm sm:text-base font-medium leading-relaxed resize-none focus:outline-none border-b border-transparent focus:border-sky-300/50"
                  />
                  <div className="mt-3 flex items-center justify-between text-[11px] text-sky-200">
                    <span>Instant Frame · {sceneData.likesCount} likes</span>
                    <span>Tap text to edit</span>
                  </div>
                </div>
              </div>
            )}

            {/* General Caption / Post Body for Non-Instant Views */}
            {activeTemplate.layout !== "ig-instant" && (
              <div className="mb-4 rounded-xl bg-slate-50 border border-slate-200 p-3.5 space-y-2">
                <textarea
                  rows={2}
                  value={sceneData.caption}
                  onChange={(e) => setSceneData((d) => ({ ...d, caption: e.target.value }))}
                  className="w-full bg-transparent text-sm text-slate-800 leading-relaxed resize-none focus:outline-none"
                />
                <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-200/80">
                  <span>{sceneData.likesCount}</span>
                  <span>{sceneData.timestamp}</span>
                </div>
              </div>
            )}

            {/* Editable Conversation / Thread Messages */}
            <div className="space-y-2.5 max-h-[270px] overflow-y-auto pr-1 mb-3">
              {sceneData.messages.map((msg) => {
                const sender = getSender(msg.senderId);
                const isOwn = msg.senderId === activeSenderId;
                return (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2 ${isOwn ? "justify-end" : "justify-start"}`}
                  >
                    {!isOwn && (
                      <div
                        className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold text-white shrink-0"
                        style={{ backgroundColor: sender.color }}
                      >
                        {sender.initials}
                      </div>
                    )}
                    <div
                      className={`group relative max-w-[78%] rounded-2xl px-3.5 py-2 text-xs sm:text-sm ${
                        isOwn
                          ? "bg-[#071936] text-white"
                          : "bg-sky-50 text-slate-900 border border-sky-200"
                      }`}
                    >
                      <div className="text-[10px] opacity-70 mb-0.5">{sender.name}</div>
                      <input
                        type="text"
                        value={msg.text}
                        onChange={(e) =>
                          setSceneData((prev) => ({
                            ...prev,
                            messages: prev.messages.map((m) =>
                              m.id === msg.id ? { ...m, text: e.target.value } : m
                            ),
                          }))
                        }
                        className="bg-transparent w-full focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => deleteMessage(msg.id)}
                        aria-label="Delete message"
                        className="hidden group-hover:flex items-center justify-center w-5 h-5 rounded-full bg-slate-800 text-white text-[10px] absolute -top-2 -right-2"
                      >
                        ×
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Composer Bar */}
            <form onSubmit={sendMessage} className="flex items-center gap-2 pt-2 border-t border-slate-200">
              <select
                value={activeSenderId}
                onChange={(e) => setActiveSenderId(e.target.value)}
                className="px-2.5 py-2 rounded-xl text-xs font-medium bg-slate-100 text-slate-800 border border-slate-200 focus:outline-none"
              >
                {cast.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={draftMessage}
                onChange={(e) => setDraftMessage(e.target.value)}
                placeholder={`Write as ${getSender(activeSenderId)?.name}...`}
                className="flex-1 px-3 py-2 rounded-xl text-xs sm:text-sm bg-slate-100 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#071936] hover:bg-[#0E2B5C] text-white text-xs font-semibold transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Send</span>
              </button>
            </form>
          </motion.div>
        </section>
      </main>

      {/* Export Modal */}
      <AnimatePresence>
        {showExportModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#040E1F]/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              className="w-full max-w-xl rounded-2xl bg-[#071936] border border-sky-300/25 text-white p-5 sm:p-6 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/15 pb-3">
                <div>
                  <h3 className="text-base font-bold">Export AUVERSE Project</h3>
                  <p className="text-xs text-sky-200/75">
                    Download SVG graphic or structured JSON scene data
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowExportModal(false)}
                  className="p-1.5 rounded-lg hover:bg-white/10"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={downloadSvgExport}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#071936] font-semibold text-xs transition"
                >
                  <ImageIcon className="w-4 h-4" />
                  <span>Download SVG</span>
                </button>
                <button
                  type="button"
                  onClick={downloadJsonExport}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition"
                >
                  <Download className="w-4 h-4" />
                  <span>Download JSON</span>
                </button>
                <button
                  type="button"
                  onClick={copyJsonPayload}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs border border-white/20 transition"
                >
                  {copiedCode ? <Check className="w-4 h-4 text-sky-300" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedCode ? "Copied JSON" : "Copy JSON"}</span>
                </button>
              </div>

              <pre className="max-h-60 overflow-auto rounded-xl bg-[#040E1F] border border-white/15 p-3.5 text-[11px] text-sky-100">
                {exportPayload}
              </pre>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
