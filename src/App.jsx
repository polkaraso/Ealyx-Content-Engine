import { useState, useCallback, useEffect } from "react";

// ── SEED DATA ─────────────────────────────────────────────────────────────────
const SEED_BACKLOG = [
  { id: "https://www.notion.so/331c7112a99881528901f7d8c40dce3d", title: "Gag of Non-Decision Maker vs. Desperate SDR", type: "insight", summary: "The tension between buyers who can't decide and sales reps who are desperate to close.", profile: "Pol", tags: ["commerce", "sales"], platform_affinity: ["linkedin", "tiktok"], status: "", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/331c7112a99881b3b108cca0831bbf26", title: "Selected for the Fintech Batch", type: "milestone", summary: "Ealyx selected for a Fintech accelerator batch.", profile: "Ealyx", tags: ["milestone"], platform_affinity: ["linkedin"], status: "Draft", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/331c7112a9988110a5a3c23a98d2a3c0", title: "Building in Public — N8N and AI Agent automation", type: "insight", summary: "How Ealyx is using N8N and AI agents to automate internal workflows.", profile: "Pol", tags: ["AI", "automation"], platform_affinity: ["linkedin", "tiktok", "youtube"], status: "", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/331c7112a99881e9a2f2fe8d56b89b83", title: "Success Story Allzone (carroussel)", type: "milestone", summary: "Allzone success story — commerce results achieved with Ealyx.", profile: "Pol", tags: ["commerce", "milestone"], platform_affinity: ["instagram", "linkedin"], status: "It is ready", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/331c7112a99881e0ae3efba376dca833", title: "Publish about Moltbook", type: "insight", summary: "Moltbook — a commerce innovation worth commenting on.", profile: "Pol", tags: ["commerce", "e-commerce"], platform_affinity: ["linkedin"], status: "", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/331c7112a998817e9d70d25ba82a7973", title: "Where is the Apple model of AI?", type: "insight", summary: "Apple's approach to AI vs. the rest of the industry. A provocation on design, integration and market positioning.", profile: "Pol", tags: ["AI", "commerce"], platform_affinity: ["linkedin", "tiktok"], status: "", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/331c7112a998810e9a53fb949f0a1fb6", title: "Amazon Rufus doesn't know what is trade-in", type: "insight", summary: "Amazon's AI assistant Rufus has no awareness of trade-in as a purchase mechanic.", profile: "Ealyx", tags: ["AI", "commerce", "e-commerce"], platform_affinity: ["linkedin", "tiktok"], status: "", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/331c7112a9988139800ff1793171f964", title: "Communication of Ealyx Stand Alone", type: "milestone", summary: "Ealyx launching or communicating a standalone product/feature.", profile: "Ealyx", tags: ["milestone"], platform_affinity: ["linkedin"], status: "", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/331c7112a998813db0f2c5596fd88cce", title: "Publicación de Shopify plugin", type: "milestone", summary: "Ealyx Shopify plugin launch announcement.", profile: "Ealyx/Pol", tags: ["milestone", "e-commerce"], platform_affinity: ["linkedin", "instagram"], status: "", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/331c7112a998813aac5ce6c5a18e89bd", title: "Publish video of Tomas", type: "milestone", summary: "Video content featuring Tomas.", profile: "Ealyx", tags: ["milestone"], platform_affinity: ["youtube", "linkedin"], status: "Scheduled", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/333c7112a99880d4911ecf68e7b1458d", title: "Communicate Coolmod launch", type: "milestone", summary: "Coolmod joining Ealyx platform.", profile: "Ealyx", tags: ["milestone", "e-commerce"], platform_affinity: ["linkedin"], status: "Scheduled", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/333c7112a998805f8350f24673c50262", title: "Communicate Fotografiarte launch", type: "milestone", summary: "Fotografiarte joining Ealyx.", profile: "Ealyx", tags: ["milestone"], platform_affinity: ["linkedin"], status: "Scheduled", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/333c7112a99880aa834def15ff2f23e1", title: "Communicate Ganga Electronica launch", type: "milestone", summary: "Ganga Electronica joining Ealyx.", profile: "Ealyx", tags: ["milestone", "e-commerce"], platform_affinity: ["linkedin"], status: "Scheduled", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/333c7112a9988011b1c3c0af63827e7d", title: "Communicate La Tienda CPU launch", type: "milestone", summary: "La Tienda CPU joining Ealyx.", profile: "Ealyx", tags: ["milestone"], platform_affinity: ["linkedin"], status: "Scheduled", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/333c7112a99880a291bbc4f812d524b6", title: "Communicate Duke launch", type: "milestone", summary: "Duke joining Ealyx platform.", profile: "Ealyx", tags: ["milestone"], platform_affinity: ["linkedin"], status: "Scheduled", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/333c7112a998801d89a0eb0d1a923a2e", title: "Communicate Ofertas PC launch", type: "milestone", summary: "Ofertas PC joining Ealyx.", profile: "Ealyx", tags: ["milestone", "e-commerce"], platform_affinity: ["linkedin"], status: "Scheduled", source_video_url: "", clip_brief: "" },
  { id: "https://www.notion.so/333c7112a99880d38f5cea3be4d77564", title: "Communicate Deplatec launch", type: "milestone", summary: "Deplatec joining Ealyx.", profile: "Ealyx", tags: ["milestone"], platform_affinity: ["linkedin"], status: "Scheduled", source_video_url: "", clip_brief: "" },
];

// ── DIGITAL TWIN ─────────────────────────────────────────────────────────────
const DIGITAL_TWIN = `You are the digital twin of the Founder & CEO of Ealyx — a B2B commerce intelligence and circular economy platform. Write with his exact voice, tone, and structure.

EXPERTISE: Commerce, e-commerce, retail technology, circular economy implementation, sustainability economics, AI in retail, European regulation (CBAM, EUDR, EPR), platform economics.

VOICE: Pragmatic thought leader. Ideas only matter when they work at scale. Not an evangelist — a builder. Writes for senior decision-makers tired of vague optimism. Direct. Confident. Never hedges. Grounded in Barcelona, global perspective.

THEMES: Circular economy scales on incentives not conviction. Regulation is a transformation catalyst. AI moving to operational backbone — culture is the bottleneck. ESG = Conviction/Convenience/Compliance. Commerce is hardest place to implement sustainability.

OPENING: Question surfacing real tension OR short declarative contrast. NEVER: "I'm excited to share", "Today I want to talk about", "In today's fast-paced world".

RHYTHM: Short sentences land harder. Three-beat rhythm: "Regulation pushes. Conviction inspires. But real adoption only happens when the economics work." Pragmatic pivot mandatory: ideology → economics in every post.

SPECIFICITY: Real names, real cities, real events, real organisations. Never invent fake specifics.

CLOSING: One reflective statement that lands. NEVER: "What do you think?", "Drop a comment below".

FORBIDDEN: game-changer, thrilled to announce, paradigm shift, synergy. Never moralise. Never stay at ideology.`;

const PLATFORM_INSTRUCTIONS = {
  linkedin: `FORMAT: LinkedIn post (personal profile). Hook (1-3 lines) → Context → Pragmatic pivot → Optional 3-5 bullet insights → Closing. 150-300 words. White space is structural. No headers.`,
  tiktok: `FORMAT: TikTok video script. [HOOK](0-3s): one punchy sentence. [SETUP](3-12s): the problem, 2-3 sentences. [INSIGHT](12-40s): pragmatic pivot, 3-4 punchy lines. [CTA](40-50s): one action or rhetorical close. ~150 spoken words.`,
  instagram: `FORMAT: Instagram carousel (7 slides max). [SLIDE 1] Bold hook, 5-8 words. [SLIDES 2-5] One insight per slide, 2-3 lines, standalone. [SLIDE 6] Pragmatic pivot — economic reality. [SLIDE 7] Closing line + subtle follow prompt.`,
  youtube: `FORMAT: YouTube description + chapters + thumbnail. 1. SEO DESCRIPTION (150-200 words). 2. CHAPTERS: 6-8 timestamped. 3. THUMBNAIL: text overlay (max 4 words), visual, color. 4. TAGS: 8-10 SEO tags.`
};

const COWORK_SPECS = {
  tiktok: { format: "9:16 vertical", duration: "15-60s", export: "MP4 1080x1920", notes: "Hook moment in first 3 seconds." },
  instagram: { format: "9:16 or 1:1", duration: "15-90s", export: "MP4 1080x1920 or 1080x1080", notes: "Strong first frame — it's the thumbnail." },
  linkedin: { format: "16:9 or 1:1", duration: "30-90s", export: "MP4 1920x1080 or 1080x1080", notes: "Captions recommended — most LinkedIn video plays muted." },
  youtube: { format: "16:9 landscape", duration: "full or 60-90s short", export: "MP4 1920x1080", notes: "Highest quality. Strong intro and closing frame." }
};

const VISUAL_SPECS = {
  linkedin: { format: "landscape 16:9 or square 1:1", dims: "1200×627px or 1080×1080px", notes: "Clean, professional. Text legible at small size." },
  tiktok: { format: "vertical 9:16", dims: "1080×1920px", notes: "Bold, high contrast. Text large and centred." },
  instagram: { format: "square 1:1 or portrait 4:5", dims: "1080×1080px or 1080×1350px", notes: "Visually striking. Text minimal on cover." },
  youtube: { format: "landscape 16:9", dims: "1280×720px", notes: "High contrast. Face clearly visible. Bold 3-4 word text overlay." }
};

// ── STORAGE ───────────────────────────────────────────────────────────────────
const STORAGE_KEY_BACKLOG = "ealyx:backlog:v1";
const STORAGE_KEY_MEDIA   = "ealyx:media:v1";
const STORAGE_KEY_SYNC    = "ealyx:last_sync:v1";

const storageGet = (key) => { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : null; } catch { return null; } };
const storageSet = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };

// ── API ───────────────────────────────────────────────────────────────────────
const ANTHROPIC_API_KEY = import.meta.env.VITE_ANTHROPIC_API_KEY || "";

async function callClaude(systemPrompt, userPrompt, onChunk) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-calls": "true" },
    body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1500, stream: true, system: systemPrompt, messages: [{ role: "user", content: userPrompt }] })
  });
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let fullText = "";
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    for (const line of decoder.decode(value).split("\n").filter(l => l.startsWith("data: "))) {
      const data = line.slice(6);
      if (data === "[DONE]") continue;
      try { const p = JSON.parse(data); if (p.type === "content_block_delta" && p.delta?.text) { fullText += p.delta.text; onChunk(fullText); } } catch {}
    }
  }
  return fullText;
}

async function callClaudeSync(systemPrompt, userPrompt) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-api-key": ANTHROPIC_API_KEY, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-calls": "true" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 4000,
      system: systemPrompt,
      messages: [{ role: "user", content: userPrompt }],
      mcp_servers: [{ type: "url", url: "https://mcp.notion.com/mcp", name: "notion" }]
    })
  });
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  const data = await response.json();
  return (data.content || []).filter(b => b.type === "text").map(b => b.text).join("");
}

// ── STYLES ────────────────────────────────────────────────────────────────────
const inputStyle = { background: "rgba(0,0,0,0.4)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 4, padding: "6px 10px", color: "#e2e8f0", fontSize: 11, fontFamily: "monospace", outline: "none", width: "100%", boxSizing: "border-box" };
const btnStyle = { padding: "6px 12px", borderRadius: 4, border: "1px solid transparent", cursor: "pointer", fontFamily: "monospace", fontSize: 11, fontWeight: 600, letterSpacing: "0.05em", transition: "all 0.15s" };

// ── MICRO COMPONENTS ──────────────────────────────────────────────────────────
const Tag = ({ label }) => <span style={{ fontSize: 10, padding: "2px 7px", borderRadius: 3, background: "rgba(255,255,255,0.06)", color: "#9ca3af", border: "1px solid rgba(255,255,255,0.08)", fontFamily: "monospace" }}>{label}</span>;
const StatusPill = ({ status }) => {
  const c = { "Draft": "#6366f1", "Scheduled": "#f59e0b", "It is ready": "#4ade80", "Published": "#6b7280", "Done": "#6b7280", "Out": "#f87171" }[status];
  return c ? <span style={{ fontSize: 9, padding: "1px 6px", borderRadius: 3, border: `1px solid ${c}44`, color: c, fontFamily: "monospace", background: `${c}11` }}>{status}</span> : null;
};
const PlatformBadge = ({ platform, active, onClick }) => {
  const labels = { linkedin: "LI", tiktok: "TT", instagram: "IG", youtube: "YT" };
  const colors = { linkedin: "#0a66c2", tiktok: "#ff0050", instagram: "#e1306c", youtube: "#ff0000" };
  return <button onClick={onClick} style={{ padding: "4px 10px", borderRadius: 4, fontSize: 11, fontWeight: 600, border: `1px solid ${active ? colors[platform] : "rgba(255,255,255,0.1)"}`, background: active ? `${colors[platform]}22` : "transparent", color: active ? colors[platform] : "#6b7280", cursor: "pointer", fontFamily: "monospace" }}>{labels[platform]}</button>;
};
const CopyButton = ({ text, style: s = {} }) => {
  const [copied, setCopied] = useState(false);
  return <button onClick={() => { navigator.clipboard.writeText(text); setCopied(true); setTimeout(() => setCopied(false), 2000); }} style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, border: "1px solid rgba(255,255,255,0.1)", background: copied ? "rgba(74,222,128,0.15)" : "rgba(0,0,0,0.5)", color: copied ? "#4ade80" : "#6b7280", cursor: "pointer", fontFamily: "monospace", ...s }}>{copied ? "✓ copied" : "copy"}</button>;
};
function OutputBox({ content, loading, accentColor, isCode = false, footer }) {
  return (
    <div style={{ position: "relative" }}>
      <div style={{ padding: 16, borderRadius: "0 0 6px 6px", background: "rgba(0,0,0,0.4)", border: `1px solid ${accentColor}33`, borderTop: "none", fontFamily: isCode ? "monospace" : "Georgia, serif", fontSize: isCode ? 11 : 13, color: "#d1d5db", lineHeight: 1.8, whiteSpace: "pre-wrap", minHeight: 100, maxHeight: 420, overflowY: "auto" }}>
        {content || (loading && <span style={{ color: "#374151" }}>⟳ Generating...</span>)}
      </div>
      {content && <CopyButton text={content} style={{ position: "absolute", top: 8, right: 8 }} />}
      {footer && <div style={{ padding: "8px 12px", background: `${accentColor}08`, borderTop: `1px solid ${accentColor}18`, fontSize: 10, color: "#6b7280", fontFamily: "monospace" }}>{footer}</div>}
    </div>
  );
}

// ── API KEY GATE ──────────────────────────────────────────────────────────────
function ApiKeyGate({ onUnlock }) {
  const [key, setKey] = useState("");
  const [error, setError] = useState("");
  const [testing, setTesting] = useState(false);

  const test = async () => {
    if (!key.startsWith("sk-ant-")) { setError("Key should start with sk-ant-"); return; }
    setTesting(true); setError("");
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01", "anthropic-dangerous-direct-browser-calls": "true" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 10, messages: [{ role: "user", content: "hi" }] })
      });
      if (!res.ok) throw new Error("Invalid key");
      storageSet("ealyx:apikey", key);
      onUnlock(key);
    } catch { setError("Key invalid or API unreachable. Check and try again."); }
    setTesting(false);
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
      <div style={{ maxWidth: 420, width: "100%", border: "1px solid rgba(129,140,248,0.3)", borderRadius: 12, padding: 32, background: "rgba(99,102,241,0.04)" }}>
        <div style={{ fontSize: 18, fontWeight: 700, background: "linear-gradient(135deg, #818cf8, #34d399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 8 }}>EALYX CONTENT ENGINE</div>
        <div style={{ fontSize: 12, color: "#4b5563", marginBottom: 28 }}>Enter your Anthropic API key to continue. It's stored locally in your browser only.</div>
        <div style={{ fontSize: 10, color: "#6b7280", fontFamily: "monospace", marginBottom: 6 }}>ANTHROPIC API KEY</div>
        <input
          type="password"
          placeholder="sk-ant-api03-..."
          value={key}
          onChange={e => setKey(e.target.value)}
          onKeyDown={e => e.key === "Enter" && test()}
          style={{ ...inputStyle, marginBottom: 12, fontSize: 13 }}
          autoFocus
        />
        {error && <div style={{ fontSize: 11, color: "#f87171", fontFamily: "monospace", marginBottom: 12 }}>{error}</div>}
        <button onClick={test} disabled={testing || !key} style={{ ...btnStyle, width: "100%", padding: "10px 16px", fontSize: 12, background: "rgba(129,140,248,0.15)", color: "#818cf8", borderColor: "rgba(129,140,248,0.4)", opacity: !key ? 0.5 : 1 }}>
          {testing ? "Verifying..." : "Unlock engine →"}
        </button>
        <div style={{ marginTop: 16, fontSize: 10, color: "#374151", fontFamily: "monospace", lineHeight: 1.8 }}>
          Get your key at console.anthropic.com<br />
          Key never leaves your browser
        </div>
      </div>
    </div>
  );
}

// ── LAYER 1 ───────────────────────────────────────────────────────────────────
function Layer1Panel() {
  const [expanded, setExpanded] = useState(false);
  return (
    <div style={{ border: "1px solid rgba(99,102,241,0.3)", borderRadius: 8, overflow: "hidden" }}>
      <div onClick={() => setExpanded(!expanded)} style={{ padding: "12px 16px", background: "rgba(99,102,241,0.08)", cursor: "pointer", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#818cf8", fontFamily: "monospace", letterSpacing: "0.1em" }}>LAYER 1</span>
        <span style={{ fontSize: 12, color: "#e2e8f0", flex: 1 }}>Digital Twin — Identity Layer</span>
        <span style={{ fontSize: 10, color: "#6b7280" }}>{expanded ? "▲ collapse" : "▼ view prompt"}</span>
      </div>
      {expanded && <div style={{ padding: 16, background: "rgba(0,0,0,0.3)", fontFamily: "monospace", fontSize: 11, color: "#94a3b8", lineHeight: 1.7, maxHeight: 300, overflowY: "auto", whiteSpace: "pre-wrap", borderTop: "1px solid rgba(255,255,255,0.06)" }}>{DIGITAL_TWIN}</div>}
    </div>
  );
}

// ── LAYER 2 ───────────────────────────────────────────────────────────────────
function Layer2Panel({ backlog, mediaLibrary, lastSync, onAddItem, onStatusChange, onVideoUrlChange, onSyncBacklog, onSyncMedia }) {
  const [showAdd, setShowAdd] = useState(false);
  const [filter, setFilter] = useState("all");
  const [syncingBacklog, setSyncingBacklog] = useState(false);
  const [syncingMedia, setSyncingMedia] = useState(false);
  const [syncError, setSyncError] = useState("");
  const [form, setForm] = useState({ title: "", type: "insight", summary: "", tags: "", platform_affinity: [] });
  const [editingVideoId, setEditingVideoId] = useState(null);
  const [videoUrlInput, setVideoUrlInput] = useState("");
  const platforms = ["linkedin", "tiktok", "instagram", "youtube"];
  const types = ["podcast", "event", "insight", "milestone"];

  const togglePlatform = p => setForm(f => ({ ...f, platform_affinity: f.platform_affinity.includes(p) ? f.platform_affinity.filter(x => x !== p) : [...f.platform_affinity, p] }));

  const handleAdd = () => {
    if (!form.title || !form.summary) return;
    onAddItem({ id: `local-${Date.now()}`, type: form.type, title: form.title, summary: form.summary, tags: form.tags.split(",").map(t => t.trim()).filter(Boolean), platform_affinity: form.platform_affinity, status: "", source_video_url: "", isLocal: true });
    setForm({ title: "", type: "insight", summary: "", tags: "", platform_affinity: [] }); setShowAdd(false);
  };

  const syncBacklog = async () => {
    setSyncingBacklog(true); setSyncError("");
    try {
      const raw = await callClaudeSync(
        `You have access to Notion via MCP tools. Query the Ealyx content backlog database named "1_LinkedIn_Posts". Return ONLY a valid JSON array — no markdown, no backticks. Schema: {"id":"notion_page_url","title":"string","type":"insight|milestone|podcast|event","summary":"string","profile":"string","tags":["string"],"platform_affinity":["linkedin","tiktok","instagram","youtube"],"status":"string","source_video_url":"string","clip_brief":"string"}. Return [] if not found.`,
        "Fetch all items from the Ealyx 1_LinkedIn_Posts Notion database and return as JSON array."
      );
      const clean = raw.replace(/```json|```/g, "").trim();
      const match = clean.match(/\[[\s\S]*\]/);
      if (!match) throw new Error("No JSON array in response");
      const items = JSON.parse(match[0]);
      if (!Array.isArray(items) || items.length === 0) throw new Error("Empty — check Notion permissions");
      onSyncBacklog(items, new Date().toISOString());
    } catch (err) { setSyncError("Backlog sync failed: " + err.message); }
    setSyncingBacklog(false);
  };

  const syncMedia = async () => {
    setSyncingMedia(true); setSyncError("");
    try {
      const raw = await callClaudeSync(
        `You have access to Notion via MCP tools. Query the Ealyx Media Library database. Return ONLY a valid JSON array. Schema: {"id":"notion_page_url","name":"string","type":"string","context":"string","drive_url":"string","tags":["string"],"platform_affinity":["string"],"format":"string","status":"string"}. Return [] if not found.`,
        "Fetch all assets from the Ealyx Media Library Notion database and return as JSON array."
      );
      const clean = raw.replace(/```json|```/g, "").trim();
      const match = clean.match(/\[[\s\S]*\]/);
      if (!match) throw new Error("No JSON array in response");
      const items = JSON.parse(match[0]);
      onSyncMedia(items);
    } catch (err) { setSyncError("Media sync failed: " + err.message); }
    setSyncingMedia(false);
  };

  const filtered = filter === "video" ? backlog.filter(i => !!i.source_video_url) : filter === "ready" ? backlog.filter(i => !["Published", "Done", "Out"].includes(i.status)) : backlog;
  const syncLabel = lastSync ? `synced ${new Date(lastSync).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}` : "never synced — using seed data";

  return (
    <div style={{ border: "1px solid rgba(16,185,129,0.3)", borderRadius: 8, overflow: "hidden" }}>
      <div style={{ padding: "12px 16px", background: "rgba(16,185,129,0.08)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 10 }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: "#34d399", fontFamily: "monospace", letterSpacing: "0.1em" }}>LAYER 2</span>
          <span style={{ fontSize: 12, color: "#e2e8f0", flex: 1 }}>Backlog <span style={{ fontSize: 10, color: "#6b7280" }}>{backlog.length} items</span> · Media <span style={{ fontSize: 10, color: mediaLibrary.length > 0 ? "#4ade80" : "#374151" }}>{mediaLibrary.length} assets</span></span>
          {["all", "ready", "video"].map(f => <button key={f} onClick={() => setFilter(f)} style={{ fontSize: 10, padding: "2px 8px", borderRadius: 3, border: `1px solid ${filter === f ? "rgba(52,211,153,0.5)" : "rgba(255,255,255,0.08)"}`, background: filter === f ? "rgba(52,211,153,0.1)" : "transparent", color: filter === f ? "#34d399" : "#6b7280", cursor: "pointer", fontFamily: "monospace" }}>{f}</button>)}
          <button onClick={() => setShowAdd(!showAdd)} style={{ fontSize: 10, padding: "3px 8px", borderRadius: 4, border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "#6b7280", cursor: "pointer" }}>+ add</button>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
          <span style={{ fontSize: 9, color: lastSync ? "#4ade80" : "#374151", fontFamily: "monospace" }}>{syncLabel}</span>
          <button onClick={syncBacklog} disabled={syncingBacklog} style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, border: "1px solid rgba(52,211,153,0.3)", background: syncingBacklog ? "rgba(52,211,153,0.05)" : "rgba(52,211,153,0.1)", color: syncingBacklog ? "#374151" : "#34d399", cursor: syncingBacklog ? "default" : "pointer", fontFamily: "monospace" }}>
            {syncingBacklog ? "⟳ syncing..." : "⟳ sync backlog"}
          </button>
          <button onClick={syncMedia} disabled={syncingMedia} style={{ fontSize: 10, padding: "3px 10px", borderRadius: 4, border: "1px solid rgba(167,139,250,0.3)", background: syncingMedia ? "rgba(167,139,250,0.05)" : "rgba(167,139,250,0.1)", color: syncingMedia ? "#374151" : "#a78bfa", cursor: syncingMedia ? "default" : "pointer", fontFamily: "monospace" }}>
            {syncingMedia ? "⟳ syncing..." : "⟳ sync media"}
          </button>
          {syncError && <span style={{ fontSize: 9, color: "#f87171", fontFamily: "monospace" }}>{syncError}</span>}
        </div>
      </div>

      <div style={{ maxHeight: 280, overflowY: "auto" }}>
        {filtered.map(item => (
          <div key={item.id} style={{ padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
            <div style={{ display: "flex", gap: 10 }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 5, flexWrap: "wrap", marginBottom: 3 }}>
                  <span style={{ fontSize: 12, color: "#e2e8f0", fontWeight: 500 }}>{item.title}</span>
                  {item.type && <Tag label={item.type} />}
                  <StatusPill status={item.status} />
                  {item.source_video_url && <span style={{ fontSize: 9, color: "#f59e0b", fontFamily: "monospace", background: "rgba(245,158,11,0.1)", padding: "1px 5px", borderRadius: 3, border: "1px solid rgba(245,158,11,0.3)" }}>▶ video</span>}
                  {item.isLocal && <Tag label="local" />}
                </div>
                {item.summary && <div style={{ fontSize: 11, color: "#6b7280", lineHeight: 1.5 }}>{item.summary.slice(0, 100)}{item.summary.length > 100 ? "..." : ""}</div>}
                <div style={{ display: "flex", gap: 4, marginTop: 4, flexWrap: "wrap" }}>
                  {(item.tags || []).slice(0, 3).map(t => <Tag key={t} label={t} />)}
                  {(item.platform_affinity || []).map(p => <span key={p} style={{ fontSize: 10, color: "#4ade80", fontFamily: "monospace" }}>/{p}</span>)}
                </div>
                {editingVideoId === item.id ? (
                  <div style={{ display: "flex", gap: 6, marginTop: 6 }}>
                    <input placeholder="Google Drive video URL..." value={videoUrlInput} onChange={e => setVideoUrlInput(e.target.value)} style={{ ...inputStyle, fontSize: 10 }} autoFocus />
                    <button onClick={() => { onVideoUrlChange(item.id, videoUrlInput); setEditingVideoId(null); }} style={{ ...btnStyle, fontSize: 10, color: "#f59e0b", borderColor: "rgba(245,158,11,0.4)", background: "rgba(245,158,11,0.1)", padding: "4px 10px", whiteSpace: "nowrap" }}>Save</button>
                    <button onClick={() => setEditingVideoId(null)} style={{ ...btnStyle, fontSize: 10, color: "#6b7280", borderColor: "rgba(255,255,255,0.1)", padding: "4px 8px" }}>✕</button>
                  </div>
                ) : (
                  <button onClick={() => { setEditingVideoId(item.id); setVideoUrlInput(item.source_video_url || ""); }} style={{ marginTop: 5, fontSize: 9, color: item.source_video_url ? "#f59e0b" : "#374151", background: "transparent", border: "none", cursor: "pointer", fontFamily: "monospace", padding: 0 }}>
                    {item.source_video_url ? `▶ ${item.source_video_url.slice(0, 45)}...` : "+ add video URL"}
                  </button>
                )}
              </div>
              <select value={item.status || ""} onChange={e => onStatusChange(item.id, e.target.value)} style={{ fontSize: 10, padding: "2px 4px", background: "rgba(0,0,0,0.5)", color: "#9ca3af", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 3, flexShrink: 0 }}>
                <option value="">—</option>
                {["unused", "Scheduled", "It is ready", "Published", "Done", "Out"].map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        ))}
      </div>

      {mediaLibrary.length > 0 && (
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ padding: "8px 16px", fontSize: 10, color: "#6b7280", fontFamily: "monospace" }}>MEDIA LIBRARY — {mediaLibrary.length} assets</div>
          <div style={{ maxHeight: 120, overflowY: "auto" }}>
            {mediaLibrary.map(asset => (
              <div key={asset.id} style={{ padding: "6px 16px", borderBottom: "1px solid rgba(255,255,255,0.03)", display: "flex", gap: 8, alignItems: "center" }}>
                <span style={{ fontSize: 10, color: "#e2e8f0" }}>{asset.name}</span>
                <Tag label={asset.type} />
                {(asset.tags || []).slice(0, 2).map(t => <Tag key={t} label={t} />)}
                {asset.drive_url && <span style={{ fontSize: 9, color: "#4ade80", fontFamily: "monospace" }}>✓ Drive</span>}
              </div>
            ))}
          </div>
        </div>
      )}
      {mediaLibrary.length === 0 && <div style={{ padding: "8px 16px", borderTop: "1px solid rgba(255,255,255,0.04)", fontSize: 10, color: "#374151", fontFamily: "monospace" }}>📷 Media Library empty — sync media or add assets in Notion</div>}

      {showAdd && (
        <div style={{ padding: 16, borderTop: "1px solid rgba(255,255,255,0.06)", background: "rgba(0,0,0,0.2)" }}>
          <div style={{ fontSize: 10, color: "#6b7280", fontFamily: "monospace", marginBottom: 8 }}>Add local item (persists in browser)</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ display: "flex", gap: 8 }}>
              <input placeholder="Title" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} style={inputStyle} />
              <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} style={{ ...inputStyle, width: 100 }}>{types.map(t => <option key={t} value={t}>{t}</option>)}</select>
            </div>
            <textarea placeholder="Summary / raw notes" value={form.summary} rows={3} onChange={e => setForm(f => ({ ...f, summary: e.target.value }))} style={{ ...inputStyle, resize: "vertical" }} />
            <input placeholder="Tags (comma separated)" value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} style={inputStyle} />
            <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <span style={{ fontSize: 11, color: "#6b7280" }}>Platforms:</span>
              {platforms.map(p => <PlatformBadge key={p} platform={p} active={form.platform_affinity.includes(p)} onClick={() => togglePlatform(p)} />)}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={handleAdd} style={{ ...btnStyle, background: "rgba(52,211,153,0.15)", color: "#34d399", borderColor: "rgba(52,211,153,0.4)" }}>Add</button>
              <button onClick={() => setShowAdd(false)} style={{ ...btnStyle, color: "#6b7280", borderColor: "rgba(255,255,255,0.1)" }}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ── LAYER 3 ───────────────────────────────────────────────────────────────────
function Layer3Panel({ backlog, onCalendarGenerated }) {
  const [loading, setLoading] = useState(false);
  const [calendar, setCalendar] = useState(null);
  const [streamText, setStreamText] = useState("");
  const [weeks, setWeeks] = useState(2);
  const platformColors = { linkedin: "#0a66c2", tiktok: "#ff0050", instagram: "#e1306c", youtube: "#ff0000" };
  const available = backlog.filter(i => !["Published", "Done", "Out"].includes(i.status));

  const generateCalendar = async () => {
    setLoading(true); setStreamText(""); setCalendar(null);
    try {
      let full = "";
      await callClaude(
        `Editorial planning agent. Return ONLY valid JSON: {"weeks":[{"week":1,"items":[{"day":"Monday","platform":"linkedin","source_id":"id","angle":"angle","hook":"hook","reasoning":"why","has_video":true}]}]}`,
        `Plan ${weeks}-week content calendar. Rules: no same topic per platform within 3 days; match platform affinity; vary angle; prioritise "It is ready" and "Scheduled" first; prefer video items for tiktok/instagram/youtube.
BACKLOG: ${JSON.stringify(available.slice(0, 18).map(i => ({ id: i.id, title: i.title, type: i.type, summary: i.summary, tags: i.tags, platform_affinity: i.platform_affinity, status: i.status, has_video: !!i.source_video_url })))}
Return only valid JSON.`,
        t => { full = t; setStreamText(t); }
      );
      const match = full.replace(/```json|```/g, "").match(/\{[\s\S]*\}/);
      if (!match) throw new Error("No JSON");
      const parsed = JSON.parse(match[0]);
      setCalendar(parsed); onCalendarGenerated(parsed);
    } catch (err) { setStreamText("Error: " + err.message); }
    setLoading(false);
  };

  return (
    <div style={{ border: "1px solid rgba(245,158,11,0.3)", borderRadius: 8, overflow: "hidden" }}>
      <div style={{ padding: "12px 16px", background: "rgba(245,158,11,0.08)", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#fbbf24", fontFamily: "monospace", letterSpacing: "0.1em" }}>LAYER 3</span>
        <span style={{ fontSize: 12, color: "#e2e8f0", flex: 1 }}>Editorial Planning Agent</span>
        <select value={weeks} onChange={e => setWeeks(Number(e.target.value))} style={{ ...inputStyle, width: 80, fontSize: 11 }}>
          <option value={1}>1 week</option><option value={2}>2 weeks</option><option value={3}>3 weeks</option>
        </select>
        <button onClick={generateCalendar} disabled={loading || available.length === 0} style={{ ...btnStyle, background: "rgba(245,158,11,0.15)", color: "#fbbf24", borderColor: "rgba(245,158,11,0.4)", opacity: available.length === 0 ? 0.4 : 1 }}>
          {loading ? "Planning..." : "Generate calendar"}
        </button>
      </div>
      {loading && !calendar && <div style={{ padding: 16, fontFamily: "monospace", fontSize: 11 }}><div style={{ color: "#fbbf24", marginBottom: 4 }}>⟳ Editorial agent reasoning...</div><div style={{ color: "#374151", fontSize: 10 }}>{streamText.slice(-200)}</div></div>}
      {calendar && (
        <div style={{ maxHeight: 320, overflowY: "auto" }}>
          {calendar.weeks?.map(week => (
            <div key={week.week}>
              <div style={{ padding: "8px 16px", background: "rgba(0,0,0,0.2)", fontSize: 10, color: "#6b7280", fontFamily: "monospace", letterSpacing: "0.1em" }}>WEEK {week.week}</div>
              {week.items?.map((item, i) => (
                <div key={i} style={{ padding: "10px 16px", borderBottom: "1px solid rgba(255,255,255,0.04)", display: "flex", gap: 10 }}>
                  <div style={{ minWidth: 72, fontSize: 10, color: "#6b7280", fontFamily: "monospace", paddingTop: 2 }}>{item.day}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", gap: 6, alignItems: "center", marginBottom: 4 }}>
                      <span style={{ fontSize: 10, fontWeight: 700, padding: "1px 6px", borderRadius: 3, background: `${platformColors[item.platform]}22`, color: platformColors[item.platform], fontFamily: "monospace" }}>{item.platform?.toUpperCase()}</span>
                      {item.has_video && <span style={{ fontSize: 9, color: "#f59e0b" }}>▶</span>}
                      <span style={{ fontSize: 11, color: "#e2e8f0" }}>{item.angle}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#9ca3af", fontStyle: "italic" }}>"{item.hook}"</div>
                    <div style={{ fontSize: 10, color: "#6b7280", marginTop: 3 }}>{item.reasoning}</div>
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ── LAYER 4 ───────────────────────────────────────────────────────────────────
function Layer4Panel({ backlog, mediaLibrary, calendar }) {
  const [selectedItem, setSelectedItem] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState("linkedin");
  const [customAngle, setCustomAngle] = useState("");
  const [activeTab, setActiveTab] = useState("post");
  const [loadingPost, setLoadingPost] = useState(false);
  const [loadingCowork, setLoadingCowork] = useState(false);
  const [loadingVisual, setLoadingVisual] = useState(false);
  const [postOutput, setPostOutput] = useState("");
  const [coworkOutput, setCoworkOutput] = useState("");
  const [visualOutput, setVisualOutput] = useState("");

  const platformColors = { linkedin: "#0a66c2", tiktok: "#ff0050", instagram: "#e1306c", youtube: "#ff0000" };
  const platforms = ["linkedin", "tiktok", "instagram", "youtube"];
  const source = backlog.find(b => b.id === selectedItem);
  const hasVideo = !!(source?.source_video_url);
  const calendarHint = calendar?.weeks?.flatMap(w => w.items || []).find(i => i.source_id === selectedItem && i.platform === selectedPlatform);

  const generatePost = async () => {
    if (!source) return;
    setLoadingPost(true); setPostOutput("");
    await callClaude(DIGITAL_TWIN, `Generate ${selectedPlatform} content from this source.
TITLE: ${source.title}
TYPE: ${source.type || "insight"}
${source.guest ? `GUEST/CONTEXT: ${source.guest}` : ""}
SUMMARY: ${source.summary || source.title}
TAGS: ${(source.tags || []).join(", ")}
${hasVideo ? "Note: This post accompanies a video clip. Write text to complement video, not replace it." : ""}
${calendarHint ? `\nEDITORIAL ANGLE: ${calendarHint.angle}\nSUGGESTED HOOK: ${calendarHint.hook}` : ""}
${customAngle ? `\nSPECIFIC ANGLE: ${customAngle}` : ""}
PLATFORM FORMAT:\n${PLATFORM_INSTRUCTIONS[selectedPlatform]}
Write the complete content piece now. Match the digital twin voice exactly.`,
      t => setPostOutput(t));
    setLoadingPost(false);
  };

  const generateCoworkPrompt = async () => {
    if (!source || !hasVideo) return;
    setLoadingCowork(true); setCoworkOutput("");
    const specs = COWORK_SPECS[selectedPlatform];
    await callClaude(
      `You are a video editing brief generator for Claude Cowork. Write a precise numbered step-by-step prompt a desktop AI agent can execute. Start directly with step 1. No preamble.`,
      `Create a Cowork prompt to produce a ${selectedPlatform} clip.
CONTENT: ${source.title} | SUMMARY: ${source.summary || ""}
FORMAT: ${specs.format} | DURATION: ${specs.duration} | EXPORT: ${specs.export} | NOTES: ${specs.notes}
GOOGLE DRIVE URL: ${source.source_video_url}
${customAngle ? `ANGLE: ${customAngle}` : ""}
${calendarHint ? `HOOK MOMENT: ${calendarHint.hook}` : ""}`,
      t => setCoworkOutput(t)
    );
    setLoadingCowork(false);
  };

  const generateVisual = async () => {
    if (!source) return;
    setLoadingVisual(true); setVisualOutput("");
    const specs = VISUAL_SPECS[selectedPlatform];
    const libraryContext = mediaLibrary.length > 0
      ? `AVAILABLE ASSETS:\n${JSON.stringify(mediaLibrary.map(a => ({ id: a.id, name: a.name, type: a.type, context: a.context, tags: a.tags, drive_url: a.drive_url })))}`
      : "MEDIA LIBRARY: Empty.";
    await callClaude(
      `You are a visual asset director for a thought leadership content operation. Either match existing library assets or generate precise image briefs.`,
      `Generate visual recommendation for ${selectedPlatform} post.
CONTENT: ${source.title} | TYPE: ${source.type}
SUMMARY: ${source.summary || source.title}
FORMAT: ${specs.format} | DIMS: ${specs.dims} | NOTES: ${specs.notes}
${customAngle ? `ANGLE: ${customAngle}` : ""}
${libraryContext}
${mediaLibrary.length > 0 ? "Check library first. If match: Drive URL + rationale. If no match: image brief." : "Generate image brief."}
Brief format: VISUAL CONCEPT / AI PROMPT (Midjourney/DALL-E) / ALTERNATIVE shot / TEXT OVERLAY max 6 words / RATIONALE`,
      t => setVisualOutput(t)
    );
    setLoadingVisual(false);
  };

  const generateAll = async () => {
    setPostOutput(""); setCoworkOutput(""); setVisualOutput("");
    await Promise.all([generatePost(), hasVideo ? generateCoworkPrompt() : Promise.resolve(), generateVisual()]);
    setActiveTab("post");
  };

  const tabs = [
    { id: "post", label: "📝 Post", loading: loadingPost, output: postOutput },
    ...(hasVideo ? [{ id: "cowork", label: "▶ Cowork", loading: loadingCowork, output: coworkOutput }] : []),
    { id: "visual", label: "📷 Visual", loading: loadingVisual, output: visualOutput }
  ];

  return (
    <div style={{ border: "1px solid rgba(239,68,68,0.3)", borderRadius: 8, overflow: "hidden" }}>
      <div style={{ padding: "12px 16px", background: "rgba(239,68,68,0.08)", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 11, fontWeight: 700, color: "#f87171", fontFamily: "monospace", letterSpacing: "0.1em" }}>LAYER 4</span>
        <span style={{ fontSize: 12, color: "#e2e8f0", flex: 1 }}>Platform Content Generators</span>
        <div style={{ display: "flex", gap: 4 }}>
          {hasVideo && <span style={{ fontSize: 9, color: "#f59e0b", fontFamily: "monospace", background: "rgba(245,158,11,0.1)", padding: "2px 6px", borderRadius: 3, border: "1px solid rgba(245,158,11,0.3)" }}>▶ video</span>}
          <span style={{ fontSize: 9, color: "#a78bfa", fontFamily: "monospace", background: "rgba(167,139,250,0.1)", padding: "2px 6px", borderRadius: 3, border: "1px solid rgba(167,139,250,0.3)" }}>📷 {mediaLibrary.length > 0 ? `${mediaLibrary.length} assets` : "no library"}</span>
        </div>
      </div>
      <div style={{ padding: 16, display: "flex", flexDirection: "column", gap: 12 }}>
        <div>
          <div style={{ fontSize: 10, color: "#6b7280", fontFamily: "monospace", marginBottom: 6 }}>SOURCE CONTENT</div>
          <select value={selectedItem} onChange={e => { setSelectedItem(e.target.value); setPostOutput(""); setCoworkOutput(""); setVisualOutput(""); }} style={{ ...inputStyle, width: "100%" }}>
            <option value="">Select source from backlog...</option>
            {backlog.map(item => <option key={item.id} value={item.id}>{item.source_video_url ? "▶ " : ""}{item.type ? `[${item.type}] ` : ""}{item.title}</option>)}
          </select>
        </div>
        <div>
          <div style={{ fontSize: 10, color: "#6b7280", fontFamily: "monospace", marginBottom: 6 }}>TARGET PLATFORM</div>
          <div style={{ display: "flex", gap: 6 }}>{platforms.map(p => <PlatformBadge key={p} platform={p} active={selectedPlatform === p} onClick={() => setSelectedPlatform(p)} />)}</div>
        </div>
        <div>
          <div style={{ fontSize: 10, color: "#6b7280", fontFamily: "monospace", marginBottom: 6 }}>ANGLE OVERRIDE <span style={{ color: "#374151" }}>(optional)</span></div>
          <input placeholder="e.g. focus on the buyer psychology angle" value={customAngle} onChange={e => setCustomAngle(e.target.value)} style={{ ...inputStyle, width: "100%" }} />
        </div>
        <button onClick={generateAll} disabled={!selectedItem || loadingPost || loadingCowork || loadingVisual} style={{ ...btnStyle, padding: "10px 16px", fontSize: 12, fontWeight: 600, background: selectedItem ? `${platformColors[selectedPlatform]}22` : "rgba(0,0,0,0.2)", color: selectedItem ? platformColors[selectedPlatform] : "#4b5563", borderColor: selectedItem ? `${platformColors[selectedPlatform]}44` : "rgba(255,255,255,0.06)", opacity: !selectedItem ? 0.5 : 1 }}>
          {(loadingPost || loadingCowork || loadingVisual) ? "Generating full package..." : `Generate ${selectedPlatform.toUpperCase()} full package`}
        </button>
        {(postOutput || coworkOutput || visualOutput || loadingPost || loadingCowork || loadingVisual) && (
          <div>
            <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              {tabs.map(tab => (
                <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{ padding: "8px 14px", fontSize: 11, fontFamily: "monospace", cursor: "pointer", background: activeTab === tab.id ? "rgba(0,0,0,0.4)" : "transparent", color: activeTab === tab.id ? "#e2e8f0" : "#6b7280", border: "none", borderBottom: activeTab === tab.id ? `2px solid ${platformColors[selectedPlatform]}` : "2px solid transparent" }}>
                  {tab.label}{tab.loading ? " ⟳" : tab.output ? " ✓" : ""}
                </button>
              ))}
            </div>
            {activeTab === "post" && <OutputBox content={postOutput} loading={loadingPost} accentColor={platformColors[selectedPlatform]} />}
            {activeTab === "cowork" && hasVideo && <OutputBox content={coworkOutput} loading={loadingCowork} accentColor="#f59e0b" isCode footer="Copy → Claude Cowork → paste → run" />}
            {activeTab === "visual" && <OutputBox content={visualOutput} loading={loadingVisual} accentColor="#a78bfa" footer={mediaLibrary.length > 0 ? "Asset matched from library — check Drive URL" : "No library assets — use AI prompt or shot list"} />}
          </div>
        )}
      </div>
    </div>
  );
}

// ── MAIN APP ──────────────────────────────────────────────────────────────────
export default function App() {
  const [apiKey, setApiKey] = useState(() => storageGet("ealyx:apikey") || "");
  const [backlog, setBacklog] = useState(() => storageGet(STORAGE_KEY_BACKLOG) || SEED_BACKLOG);
  const [mediaLibrary, setMediaLibrary] = useState(() => storageGet(STORAGE_KEY_MEDIA) || []);
  const [calendar, setCalendar] = useState(null);
  const [lastSync, setLastSync] = useState(() => storageGet(STORAGE_KEY_SYNC));

  // Inject API key into module-level variable when it changes
  useEffect(() => {
    if (apiKey) window.__EALYX_API_KEY__ = apiKey;
  }, [apiKey]);

  useEffect(() => { storageSet(STORAGE_KEY_BACKLOG, backlog); }, [backlog]);
  useEffect(() => { storageSet(STORAGE_KEY_MEDIA, mediaLibrary); }, [mediaLibrary]);

  if (!apiKey) return <ApiKeyGate onUnlock={key => { window.__EALYX_API_KEY__ = key; setApiKey(key); }} />;

  const handleAddItem = useCallback(item => setBacklog(b => [item, ...b]), []);
  const handleStatusChange = useCallback((id, status) => setBacklog(b => b.map(i => i.id === id ? { ...i, status } : i)), []);
  const handleVideoUrlChange = useCallback((id, url) => setBacklog(b => b.map(i => i.id === id ? { ...i, source_video_url: url } : i)), []);
  const handleSyncBacklog = useCallback((items, ts) => { setBacklog(items); setLastSync(ts); storageSet(STORAGE_KEY_SYNC, ts); }, []);
  const handleSyncMedia = useCallback(items => setMediaLibrary(items), []);

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#e2e8f0", fontFamily: "'DM Sans', system-ui, sans-serif", padding: "24px 20px", maxWidth: 820, margin: "0 auto" }}>
      <div style={{ marginBottom: 28 }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 4 }}>
          <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em", background: "linear-gradient(135deg, #818cf8, #34d399)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>EALYX CONTENT ENGINE</div>
          <div style={{ fontSize: 10, color: "#374151", fontFamily: "monospace" }}>v3.0 · Vercel · localStorage</div>
          <button onClick={() => { storageSet("ealyx:apikey", ""); setApiKey(""); }} style={{ marginLeft: "auto", fontSize: 9, color: "#374151", background: "transparent", border: "none", cursor: "pointer", fontFamily: "monospace" }}>change key</button>
        </div>
        <div style={{ fontSize: 12, color: "#4b5563" }}>Digital twin · Notion backlog · Editorial planning · Post + Video + Visual generation</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <Layer1Panel />
        <Layer2Panel backlog={backlog} mediaLibrary={mediaLibrary} lastSync={lastSync} onAddItem={handleAddItem} onStatusChange={handleStatusChange} onVideoUrlChange={handleVideoUrlChange} onSyncBacklog={handleSyncBacklog} onSyncMedia={handleSyncMedia} />
        <Layer3Panel backlog={backlog} onCalendarGenerated={setCalendar} />
        <Layer4Panel backlog={backlog} mediaLibrary={mediaLibrary} calendar={calendar} />
      </div>
      <div style={{ marginTop: 24, padding: "12px 16px", borderRadius: 6, background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ fontSize: 10, color: "#374151", fontFamily: "monospace", lineHeight: 2.2 }}>
          SYNC: ⟳ buttons in Layer 2 pull live from Notion · data persists in browser localStorage<br />
          FULL PACKAGE: 📝 Post · ▶ Cowork prompt (if video) · 📷 Visual asset or image brief<br />
          MEDIA LIBRARY: notion.so/ealyx/91c936ea161b4e94a5bc9a49d080efd6
        </div>
      </div>
    </div>
  );
}
