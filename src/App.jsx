import { useState, useRef } from "react";

// ═══════════════════════════════════════════
// APPLE DESIGN SYSTEM
// ═══════════════════════════════════════════

const C = {
  bg: "#000000",
  surface: "#0d0d0d",
  surface2: "#161616",
  surface3: "#1c1c1e",
  card: "#1c1c1e",
  border: "rgba(255,255,255,0.08)",
  borderLight: "rgba(255,255,255,0.12)",
  text: "#f5f5f7",
  textSecondary: "#86868b",
  textTertiary: "#48484a",
  accent: "#0a84ff",
  green: "#30d158",
  red: "#ff453a",
  orange: "#ff9f0a",
  purple: "#bf5af2",
  teal: "#64d2ff",
  yellow: "#ffd60a",
  pink: "#ff375f",
};

const CRITERIA = [
  { key: "hook_quality", label: "Hook Quality", icon: "🎯" },
  { key: "storytelling", label: "Storytelling & Structure", icon: "📖" },
  { key: "persona_alignment", label: "Persona Alignment", icon: "👤" },
  { key: "curiosity_loops", label: "Curiosity Loops", icon: "🔄" },
  { key: "core_desires", label: "Core Human Desires", icon: "💎" },
  { key: "credibility", label: "Credibility & Trust", icon: "🛡" },
  { key: "cta", label: "Call to Action", icon: "🚀" },
];

const AWARENESS_LEVELS = [
  { value: "unaware", label: "Unaware" },
  { value: "problem_aware", label: "Problem-Aware" },
  { value: "solution_aware", label: "Solution-Aware" },
  { value: "product_aware", label: "Product-Aware" },
  { value: "most_aware", label: "Most Aware" },
];

const SCRIPT_TYPES = [
  { value: "ugc", label: "UGC" },
  { value: "brand_voice", label: "Brand Voice" },
  { value: "skit", label: "Skit" },
  { value: "storytelling", label: "Storytelling" },
  { value: "educational", label: "Educational" },
  { value: "general", label: "General" },
];

const PLATFORMS = [
  { value: "meta", label: "Meta (FB/IG)" },
  { value: "tiktok", label: "TikTok" },
  { value: "youtube", label: "YouTube" },
  { value: "other", label: "Other" },
];

const SOPHISTICATION_STAGES = [
  { value: "1", label: "1 — First (make the claim)" },
  { value: "2", label: "2 — Enlarge (bigger claims)" },
  { value: "3", label: "3 — Mechanism (new how)" },
  { value: "4", label: "4 — Proof (stack evidence)" },
  { value: "5", label: "5 — Identification (belong)" },
];

const globalCSS = `
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { background: ${C.bg}; font-family: -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'SF Pro Text', 'Helvetica Neue', sans-serif; -webkit-font-smoothing: antialiased; }
  ::selection { background: ${C.accent}40; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: ${C.textTertiary}; border-radius: 3px; }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: translateY(0); } }
  @keyframes pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.4; } }
  @keyframes spin { to { transform: rotate(360deg); } }
  .fade-in { animation: fadeIn 0.4s ease-out forwards; }
`;

// ═══════════════════════════════════════════
// DEFAULT CLIENT PROFILE
// ═══════════════════════════════════════════

const DEFAULT_CLIENT = {
  clientName: "",
  productName: "",
  productDescription: "",
  niche: "",
  pricePoint: "",
  usp: "",
  mechanism: "",
  brandVoice: "",
  targetAvatar: "",
  avatarPains: "",
  avatarDesires: "",
  whatTheyveTriedBefore: "",
  commonObjections: "",
  customerLanguage: "",
  awarenessLevel: "",
  sophisticationStage: "",
  competitors: "",
  competitorAngles: "",
  whatWorkedBefore: "",
  whatFailedBefore: "",
  proofPoints: "",
  offer: "",
};

// ═══════════════════════════════════════════
// SYSTEM PROMPT
// ═══════════════════════════════════════════

const SYSTEM_PROMPT = `You are an elite Creative Strategist and Direct Response Copywriter with 20+ years of experience. Deep knowledge of Breakthrough Advertising (Schwartz), Ogilvy, and modern DTC creative methods.

Grade ad scripts across 7 criteria. Each criterion 1-10. Minimum 8/10 across ALL criteria to pass.

CRITICAL: You will receive CLIENT CONTEXT with the script. Use this context to grade MORE SPECIFICALLY:
- If the client says "proof-based hooks work best" and the script has no proof in the hook, flag it hard.
- If competitors are running certain angles, note whether this script differentiates or copies.
- If past winners used specific language patterns, check if this script follows or ignores those patterns.
- If past failures had specific issues, check if this script repeats those mistakes.
- Grade persona alignment against the ACTUAL avatar provided, not a generic one.
- Grade awareness level against the CLIENT'S market awareness, not your assumption.
- Use their customer language to check if the script sounds authentic.
- Check if the mechanism/USP is properly leveraged.
- Verify the offer matches what the client actually offers.

THE 7 CRITERIA:

1. HOOK QUALITY - Pattern interrupt, specificity, emotional charge, length (1-4 sec), audience targeting, phrasing variety. Red flags: generic openings, too long, no emotional trigger.

2. STORYTELLING & STRUCTURE - Clear narrative arc (Hook > Problem > Failed solutions > Product > Features-as-benefits > Social proof > Transformation > CTA), emotional escalation, show don't tell, pacing, transition quality.

3. PERSONA ALIGNMENT - Persona specificity, language match (check against provided customer language), pain point accuracy (check against provided pains), desire accuracy, scenario relatability, voice authenticity.

4. CURIOSITY LOOPS - Open loops, information gaps, micro-hooks every 5-8 seconds, payoff delivery, progressive revelation.

5. CORE HUMAN DESIRES - Status, Belonging, Security, Transformation, Freedom, Love, Health, Comfort, Self-Expression, Achievement. Desire stacking, alignment, depth.

6. CREDIBILITY & TRUST - Social proof, specificity, authority signals, risk reversal, objection handling (check against provided objections), authenticity.

7. CALL TO ACTION - Clarity, urgency/scarcity, desire alignment, offer strength (check against actual offer), friction reduction, natural flow.

SCORING: 8 = genuinely strong. 7 = decent but clear gaps. 6 or below = needs significant work.

Respond ONLY in valid JSON:
{
  "product": "product name",
  "script_type": "type",
  "estimated_seconds": 30,
  "target_persona": "persona description",
  "verdict": "PASS" or "FAIL",
  "overall_score": 7.5,
  "scores": {
    "hook_quality": { "score": 8, "working": "what works", "issues": "what falls short with line references", "rewrite": "specific rewrite" },
    "storytelling": { "score": 7, "working": "...", "issues": "...", "rewrite": "..." },
    "persona_alignment": { "score": 8, "working": "...", "issues": "...", "rewrite": "..." },
    "curiosity_loops": { "score": 6, "working": "...", "issues": "...", "rewrite": "..." },
    "core_desires": { "score": 7, "working": "...", "issues": "...", "rewrite": "..." },
    "credibility": { "score": 8, "working": "...", "issues": "...", "rewrite": "..." },
    "cta": { "score": 7, "working": "...", "issues": "...", "rewrite": "..." }
  },
  "priority_fixes": ["fix 1", "fix 2", "fix 3"],
  "awareness_check": {
    "current_level": "solution_aware",
    "appropriate": true,
    "recommendation": "explanation"
  },
  "desire_check": {
    "primary_desire": "Transformation",
    "supporting_desire": "Status",
    "congruent": true,
    "mismatches": "explanation if any"
  },
  "competitor_differentiation": "How this script compares to competitor angles. Does it stand out or blend in?",
  "client_context_flags": ["Specific flags based on client context, e.g. 'Script ignores the mechanism that worked in past winners', 'Uses language the avatar wouldnt use', 'Doesnt address the #1 objection the client flagged'"]
}

Be direct. Reference specific lines. Provide concrete rewrites. Think like a media buyer spending real money. Grade against the best DTC ads.`;

// ═══════════════════════════════════════════
// UI COMPONENTS
// ═══════════════════════════════════════════

function Button({ children, onClick, variant = "secondary", size = "md", disabled, fullWidth }) {
  const variants = {
    primary: { background: C.accent, color: "#fff", border: "none" },
    secondary: { background: C.surface3, color: C.text, border: `1px solid ${C.border}` },
    ghost: { background: "transparent", color: C.textSecondary, border: "none" },
    danger: { background: C.red + "18", color: C.red, border: `1px solid ${C.red}30` },
  };
  const sizes = {
    sm: { padding: "6px 14px", fontSize: 12 },
    md: { padding: "10px 20px", fontSize: 14 },
    lg: { padding: "14px 28px", fontSize: 15 },
  };
  const v = variants[variant]; const s = sizes[size];
  return (
    <button onClick={onClick} disabled={disabled} style={{
      ...s, fontFamily: "inherit", fontWeight: 500, borderRadius: 10,
      cursor: disabled ? "default" : "pointer", opacity: disabled ? 0.35 : 1,
      transition: "all 0.2s ease", width: fullWidth ? "100%" : "auto",
      display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8,
      background: v.background, color: v.color, border: v.border || "none",
      letterSpacing: "-0.01em",
    }}>{children}</button>
  );
}

function Input({ label, value, onChange, placeholder, type = "text", textarea, rows = 3, hint }) {
  const shared = {
    width: "100%", fontFamily: "inherit", fontSize: 14, color: C.text,
    background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10,
    padding: "12px 16px", outline: "none", transition: "border-color 0.2s ease",
  };
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: C.textSecondary, marginBottom: hint ? 2 : 6 }}>{label}</label>}
      {hint && <div style={{ fontSize: 11, color: C.textTertiary, marginBottom: 6, lineHeight: 1.4 }}>{hint}</div>}
      {textarea ? (
        <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows}
          style={{ ...shared, resize: "vertical", lineHeight: 1.6 }}
          onFocus={e => e.target.style.borderColor = C.accent} onBlur={e => e.target.style.borderColor = C.border} />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
          style={shared}
          onFocus={e => e.target.style.borderColor = C.accent} onBlur={e => e.target.style.borderColor = C.border} />
      )}
    </div>
  );
}

function Select({ label, value, onChange, options, hint }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: C.textSecondary, marginBottom: hint ? 2 : 6 }}>{label}</label>}
      {hint && <div style={{ fontSize: 11, color: C.textTertiary, marginBottom: 6 }}>{hint}</div>}
      <select value={value} onChange={e => onChange(e.target.value)}
        style={{
          fontFamily: "inherit", fontSize: 14, color: C.text, background: C.surface2,
          border: `1px solid ${C.border}`, borderRadius: 10, padding: "12px 16px",
          width: "100%", outline: "none", cursor: "pointer",
        }}>
        <option value="">Select...</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function TabBar({ tabs, active, onChange }) {
  return (
    <div style={{ display: "flex", gap: 4, background: C.surface2, borderRadius: 12, padding: 3, marginBottom: 24 }}>
      {tabs.map(t => (
        <button key={t.key} onClick={() => onChange(t.key)} style={{
          flex: 1, padding: "10px 16px", borderRadius: 10, border: "none",
          fontFamily: "inherit", fontSize: 13, fontWeight: 600, cursor: "pointer",
          letterSpacing: "-0.01em", transition: "all 0.2s ease",
          background: active === t.key ? C.surface3 : "transparent",
          color: active === t.key ? C.text : C.textTertiary,
        }}>{t.label}{t.badge ? <span style={{ marginLeft: 6, fontSize: 10, color: C.green, fontWeight: 700 }}>{t.badge}</span> : null}</button>
      ))}
    </div>
  );
}

function ScoreBar({ score, label, icon }) {
  const pct = (score / 10) * 100;
  const color = score >= 8 ? C.green : score >= 6 ? C.orange : C.red;
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
        <span style={{ fontSize: 13, fontWeight: 500, color: C.textSecondary }}>{icon} {label}</span>
        <span style={{ fontSize: 15, fontWeight: 700, color, letterSpacing: "-0.02em" }}>{score}/10</span>
      </div>
      <div style={{ height: 6, background: C.surface3, borderRadius: 3, overflow: "hidden" }}>
        <div style={{ height: "100%", borderRadius: 3, width: `${pct}%`, background: color, transition: "width 0.6s ease" }} />
      </div>
    </div>
  );
}

function Verdict({ pass, score }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 16, padding: "20px 24px",
      background: pass ? C.green + "10" : C.red + "10",
      border: `1px solid ${pass ? C.green + "30" : C.red + "30"}`,
      borderRadius: 16, marginBottom: 24,
    }}>
      <div style={{
        width: 56, height: 56, borderRadius: 28,
        background: pass ? C.green + "20" : C.red + "20",
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24,
      }}>
        {pass ? "✅" : "❌"}
      </div>
      <div>
        <div style={{ fontSize: 22, fontWeight: 700, color: pass ? C.green : C.red, letterSpacing: "-0.03em" }}>
          {pass ? "PASS" : "DOES NOT PASS"}
        </div>
        <div style={{ fontSize: 14, color: C.textSecondary, marginTop: 2 }}>
          Overall: {score}/10 {!pass && "— all criteria need 8+ to pass"}
        </div>
      </div>
    </div>
  );
}

function FeedbackCard({ criterion, data, index }) {
  const [expanded, setExpanded] = useState(false);
  const color = data.score >= 8 ? C.green : data.score >= 6 ? C.orange : C.red;
  return (
    <div style={{
      background: C.card, borderRadius: 16, border: `1px solid ${C.border}`,
      marginBottom: 8, overflow: "hidden",
      animation: `fadeIn 0.4s ease-out ${index * 0.05}s both`,
    }}>
      <div onClick={() => setExpanded(!expanded)} style={{
        padding: "16px 20px", cursor: "pointer", display: "flex",
        alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 18 }}>{criterion.icon}</span>
          <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.02em" }}>{criterion.label}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 17, fontWeight: 700, color }}>{data.score}/10</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke={C.textTertiary} strokeWidth="2"
            style={{ transform: expanded ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s ease" }}>
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </div>
      {expanded && (
        <div style={{ padding: "0 20px 20px", borderTop: `1px solid ${C.border}` }}>
          {data.working && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: C.green, marginBottom: 6, letterSpacing: "0.03em" }}>WHAT'S WORKING</div>
              <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>{data.working}</div>
            </div>
          )}
          {data.issues && (
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: C.red, marginBottom: 6, letterSpacing: "0.03em" }}>ISSUES</div>
              <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>{data.issues}</div>
            </div>
          )}
          {data.rewrite && (
            <div style={{ marginTop: 14 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: C.accent, marginBottom: 6, letterSpacing: "0.03em" }}>SUGGESTED REWRITE</div>
              <div style={{
                fontSize: 13, color: C.text, lineHeight: 1.6,
                background: C.surface2, borderRadius: 10, padding: "12px 16px",
                borderLeft: `3px solid ${C.accent}`,
              }}>{data.rewrite}</div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ContextCompleteness({ client }) {
  const fields = Object.entries(client).filter(([k]) => k !== "clientName");
  const filled = fields.filter(([, v]) => v && v.trim()).length;
  const total = fields.length;
  const pct = Math.round((filled / total) * 100);
  const color = pct >= 75 ? C.green : pct >= 40 ? C.orange : C.red;
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ height: 4, flex: 1, background: C.surface3, borderRadius: 2, overflow: "hidden" }}>
        <div style={{ height: "100%", background: color, borderRadius: 2, width: `${pct}%`, transition: "width 0.3s ease" }} />
      </div>
      <span style={{ fontSize: 12, fontWeight: 600, color, minWidth: 36 }}>{pct}%</span>
    </div>
  );
}

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════

export default function App() {
  const [tab, setTab] = useState("context");
  const [client, setClient] = useState({ ...DEFAULT_CLIENT });
  const [script, setScript] = useState("");
  const [scriptType, setScriptType] = useState("");
  const [platform, setPlatform] = useState("");
  const [desiredLength, setDesiredLength] = useState("");
  const [additionalNotes, setAdditionalNotes] = useState("");

  const [isGrading, setIsGrading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [gradeHistory, setGradeHistory] = useState([]);

  const resultRef = useRef(null);
  const u = (k) => (v) => setClient(p => ({ ...p, [k]: v }));

  const contextFilled = Object.entries(client).filter(([k]) => k !== "clientName").filter(([, v]) => v && v.trim()).length;
  const canGrade = script.trim().length > 20;

  const buildUserMessage = () => {
    let msg = "";

    // Inject client context
    const hasContext = contextFilled > 0;
    if (hasContext) {
      msg += "CLIENT CONTEXT:\n";
      if (client.clientName) msg += `Client: ${client.clientName}\n`;
      if (client.productName) msg += `Product: ${client.productName}\n`;
      if (client.productDescription) msg += `Product Description: ${client.productDescription}\n`;
      if (client.niche) msg += `Niche/Market: ${client.niche}\n`;
      if (client.pricePoint) msg += `Price Point: ${client.pricePoint}\n`;
      if (client.usp) msg += `USP: ${client.usp}\n`;
      if (client.mechanism) msg += `Mechanism: ${client.mechanism}\n`;
      if (client.brandVoice) msg += `Brand Voice: ${client.brandVoice}\n`;
      if (client.targetAvatar) msg += `Target Avatar: ${client.targetAvatar}\n`;
      if (client.avatarPains) msg += `Avatar Pain Points: ${client.avatarPains}\n`;
      if (client.avatarDesires) msg += `Avatar Desires: ${client.avatarDesires}\n`;
      if (client.whatTheyveTriedBefore) msg += `What Avatar Has Tried Before: ${client.whatTheyveTriedBefore}\n`;
      if (client.commonObjections) msg += `Common Objections: ${client.commonObjections}\n`;
      if (client.customerLanguage) msg += `Real Customer Language (from reviews): ${client.customerLanguage}\n`;
      if (client.awarenessLevel) msg += `Market Awareness Level: ${client.awarenessLevel.replace(/_/g, "-")}\n`;
      if (client.sophisticationStage) msg += `Market Sophistication Stage: ${client.sophisticationStage}\n`;
      if (client.competitors) msg += `Key Competitors: ${client.competitors}\n`;
      if (client.competitorAngles) msg += `What Competitors Are Running (angles, hooks, offers): ${client.competitorAngles}\n`;
      if (client.whatWorkedBefore) msg += `What Has Worked Before For This Client: ${client.whatWorkedBefore}\n`;
      if (client.whatFailedBefore) msg += `What Has Failed Before: ${client.whatFailedBefore}\n`;
      if (client.proofPoints) msg += `Proof Points Available: ${client.proofPoints}\n`;
      if (client.offer) msg += `Current Offer: ${client.offer}\n`;
      msg += "\nUSE THIS CONTEXT to grade more specifically. Flag anything in the script that contradicts or ignores this context.\n\n";
    }

    msg += `GRADE THIS AD SCRIPT:\n\n---\n${script.trim()}\n---\n`;
    if (scriptType) msg += `\nScript Type: ${scriptType.toUpperCase()}`;
    if (platform) msg += `\nPlatform: ${platform}`;
    if (desiredLength) msg += `\nDesired Length: ${desiredLength}s`;
    if (additionalNotes) msg += `\nAdditional Notes: ${additionalNotes}`;

    if (gradeHistory.length > 0) {
      const prev = gradeHistory[gradeHistory.length - 1];
      msg += `\n\nRESUBMISSION. Previous score: ${prev.overall_score}/10. Verdict: ${prev.verdict}. Note what improved or declined.`;
    }
    return msg;
  };

  const gradeScript = async () => {
    setIsGrading(true); setError(null);
    try {
      const res = await fetch("/api/grade", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 4000,
          system: SYSTEM_PROMPT,
          messages: [{ role: "user", content: buildUserMessage() }],
        }),
      });
      const ct = res.headers.get("content-type") || "";
      if (!ct.includes("application/json")) {
        const t = await res.text();
        throw new Error("Server error (" + res.status + "): " + t.substring(0, 200));
      }
      const data = await res.json();
      if (data.error) throw new Error(typeof data.error === "string" ? data.error : data.error.message || JSON.stringify(data.error));
      const text = (data.content?.[0]?.text || "").replace(/```json|```/g, "").trim();
      if (!text) throw new Error("Empty response.");
      const parsed = JSON.parse(text);
      setResult(parsed);
      setGradeHistory(prev => [...prev, parsed]);
      setTab("result");
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (e) { setError(e.message); }
    setIsGrading(false);
  };

  const resetAll = () => {
    setClient({ ...DEFAULT_CLIENT }); setScript(""); setScriptType(""); setPlatform("");
    setDesiredLength(""); setAdditionalNotes(""); setResult(null); setError(null);
    setGradeHistory([]); setTab("context");
  };

  const revise = () => {
    setResult(null); setError(null); setTab("script");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const tabs = [
    { key: "context", label: "Client Profile", badge: contextFilled > 0 ? `${contextFilled}` : null },
    { key: "script", label: "Grade Script" },
  ];
  if (result) tabs.push({ key: "result", label: "Results" });

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text }}>
      <style>{globalCSS}</style>

      <nav style={{
        position: "sticky", top: 0, zIndex: 100,
        background: "rgba(0,0,0,0.72)", backdropFilter: "blur(20px) saturate(180%)",
        borderBottom: `1px solid ${C.border}`, padding: "0 28px",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto", height: 52, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.02em" }}>Script Grader</span>
            <span style={{ fontSize: 12, color: C.textTertiary }}>D-DOUBLEU MEDIA</span>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {result && <Button variant="primary" size="sm" onClick={revise}>Revise</Button>}
            {(result || script || contextFilled > 0) && <Button variant="ghost" size="sm" onClick={resetAll}>Reset</Button>}
          </div>
        </div>
      </nav>

      {error && (
        <div style={{ background: C.red + "10", borderBottom: `1px solid ${C.red}25`, padding: "12px 28px" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, color: C.red }}>{error}</span>
            <Button variant="ghost" size="sm" onClick={() => setError(null)}>Dismiss</Button>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "32px 28px" }}>
        <TabBar tabs={tabs} active={tab} onChange={setTab} />

        {/* ═══ CLIENT PROFILE TAB ═══ */}
        {tab === "context" && (
          <div className="fade-in">
            <h1 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 4 }}>Client Profile</h1>
            <p style={{ fontSize: 15, color: C.textSecondary, marginBottom: 8, lineHeight: 1.5 }}>
              Fill this in once per client. The more context you give, the more specific the grading.
            </p>
            <div style={{ marginBottom: 24 }}><ContextCompleteness client={client} /></div>

            {/* Product */}
            <div style={{ background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}`, marginBottom: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Product & Brand</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
                <Input label="Client Name" value={client.clientName} onChange={u("clientName")} placeholder="Glow Skin Co" />
                <Input label="Product Name" value={client.productName} onChange={u("productName")} placeholder="Dark Spot Corrector" />
              </div>
              <Input label="Product Description" value={client.productDescription} onChange={u("productDescription")}
                placeholder="What it is, what it does, key ingredients/features" textarea rows={2} />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
                <Input label="Niche / Market" value={client.niche} onChange={u("niche")} placeholder="Skincare, anti-aging" />
                <Input label="Price Point" value={client.pricePoint} onChange={u("pricePoint")} placeholder="$39, or $29/mo subscription" />
              </div>
              <Input label="USP" value={client.usp} onChange={u("usp")}
                hint="What makes this product different from everything else?"
                placeholder="Only dark spot corrector with 3x concentration of Vitamin C + bakuchiol" />
              <Input label="Mechanism" value={client.mechanism} onChange={u("mechanism")}
                hint="The unique HOW — why does this product work when others don't?"
                placeholder="TriBright Complex penetrates 3 layers deep vs surface-level treatments" />
              <Input label="Brand Voice" value={client.brandVoice} onChange={u("brandVoice")}
                placeholder="Clean, clinical but warm. Not girly, not too serious. Think dermatologist friend." />
            </div>

            {/* Avatar */}
            <div style={{ background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}`, marginBottom: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Target Avatar</div>
              <Input label="Who is the ideal customer?" value={client.targetAvatar} onChange={u("targetAvatar")}
                placeholder="Women 30-55, post-pregnancy or sun damage, tried multiple products, skeptical" textarea rows={2} />
              <Input label="Their biggest pain points" value={client.avatarPains} onChange={u("avatarPains")}
                hint="The real frustrations they feel daily"
                placeholder="Dark spots make them look older, feel self-conscious without makeup, nothing works, wasted hundreds" textarea rows={2} />
              <Input label="Their deepest desires" value={client.avatarDesires} onChange={u("avatarDesires")}
                hint="What they actually WANT (not what the product does)"
                placeholder="Confidence without makeup, compliments on their skin, looking younger than their age" textarea rows={2} />
              <Input label="What they've tried before" value={client.whatTheyveTriedBefore} onChange={u("whatTheyveTriedBefore")}
                placeholder="Drugstore products, expensive serums, chemical peels, dermatologist visits" />
              <Input label="Common objections" value={client.commonObjections} onChange={u("commonObjections")}
                hint="Why they hesitate to buy"
                placeholder="'Nothing works for me', 'Seems too good to be true', 'Why is it so expensive?'" textarea rows={2} />
              <Input label="Real customer language" value={client.customerLanguage} onChange={u("customerLanguage")}
                hint="Copy-paste from reviews, comments, Reddit. This is gold for persona grading."
                placeholder="'I've literally tried everything', 'my spots faded in 2 weeks omg', 'finally something that actually works'" textarea rows={3} />
            </div>

            {/* Market */}
            <div style={{ background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}`, marginBottom: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Market & Competitors</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
                <Select label="Market Awareness Level" value={client.awarenessLevel} onChange={u("awarenessLevel")} options={AWARENESS_LEVELS}
                  hint="Where most of the target audience sits" />
                <Select label="Sophistication Stage" value={client.sophisticationStage} onChange={u("sophisticationStage")} options={SOPHISTICATION_STAGES}
                  hint="Schwartz's 5 stages" />
              </div>
              <Input label="Key Competitors" value={client.competitors} onChange={u("competitors")}
                placeholder="Brand A, Brand B, Brand C" />
              <Input label="What competitors are running" value={client.competitorAngles} onChange={u("competitorAngles")}
                hint="Their hooks, angles, offers, creative styles — what you've seen in ad libraries"
                placeholder="Brand A: before/after focused, 50% off. Brand B: dermatologist testimonials. Brand C: ingredient education." textarea rows={3} />
            </div>

            {/* Performance History */}
            <div style={{ background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}`, marginBottom: 12 }}>
              <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Performance History</div>
              <Input label="What's worked before" value={client.whatWorkedBefore} onChange={u("whatWorkedBefore")}
                hint="Winning hooks, angles, formats, offers — be specific"
                placeholder="UGC testimonials outperform brand voice 3:1. Hooks with 'I stopped spending $X' convert best. Proof-stacking ads win." textarea rows={3} />
              <Input label="What's failed" value={client.whatFailedBefore} onChange={u("whatFailedBefore")}
                hint="Angles, hooks, or approaches that flopped"
                placeholder="Generic 'Tired of dark spots?' hooks. Ingredient-led education. Discount-only offers without story." textarea rows={3} />
              <Input label="Proof points available" value={client.proofPoints} onChange={u("proofPoints")}
                placeholder="12,000+ customers, 4.8 star avg, clinical study, dermatologist endorsed, before/afters" />
              <Input label="Current offer" value={client.offer} onChange={u("offer")}
                placeholder="Buy 2 get 1 free + free shipping, 60-day money back guarantee" />
            </div>

            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              <Button variant="primary" size="lg" onClick={() => setTab("script")}>Continue to Script</Button>
              <Button variant="secondary" size="lg" onClick={() => setTab("script")}>Skip Context</Button>
            </div>
          </div>
        )}

        {/* ═══ SCRIPT TAB ═══ */}
        {tab === "script" && !result && (
          <div className="fade-in">
            <h1 style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 4 }}>
              {gradeHistory.length > 0 ? "Revise & Regrade" : "Grade your script"}
            </h1>
            <p style={{ fontSize: 15, color: C.textSecondary, marginBottom: 8, lineHeight: 1.5 }}>
              {contextFilled > 0
                ? <span>Grading with <span style={{ color: C.green, fontWeight: 600 }}>{contextFilled} context fields</span> from client profile.</span>
                : <span style={{ color: C.orange }}>No client context. <span onClick={() => setTab("context")} style={{ color: C.accent, cursor: "pointer", textDecoration: "underline" }}>Add context</span> for more specific grading.</span>}
              {gradeHistory.length > 0 && <span style={{ color: C.accent, marginLeft: 8 }}>Regrade #{gradeHistory.length + 1}</span>}
            </p>

            {/* Show client summary if context exists */}
            {contextFilled > 0 && client.clientName && (
              <div style={{
                background: C.card, borderRadius: 12, padding: "12px 16px",
                border: `1px solid ${C.border}`, marginBottom: 16,
                display: "flex", alignItems: "center", justifyContent: "space-between",
              }}>
                <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{client.clientName}</span>
                  {client.productName && <span style={{ fontSize: 12, color: C.textTertiary }}>· {client.productName}</span>}
                  {client.awarenessLevel && <span style={{ fontSize: 11, color: C.purple, background: C.purple + "15", padding: "2px 8px", borderRadius: 10 }}>{client.awarenessLevel.replace(/_/g, "-")}</span>}
                  {client.sophisticationStage && <span style={{ fontSize: 11, color: C.orange, background: C.orange + "15", padding: "2px 8px", borderRadius: 10 }}>Stage {client.sophisticationStage}</span>}
                </div>
                <Button variant="ghost" size="sm" onClick={() => setTab("context")}>Edit</Button>
              </div>
            )}

            <Input label="Ad Script" value={script} onChange={setScript}
              placeholder="Paste your full ad script here..." textarea rows={12} />

            <div style={{
              background: C.card, borderRadius: 16, padding: 20,
              border: `1px solid ${C.border}`, marginBottom: 20,
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 14 }}>Script Details</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0 10px" }}>
                <Select label="Script Type" value={scriptType} onChange={setScriptType} options={SCRIPT_TYPES} />
                <Select label="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} />
                <Input label="Length (seconds)" value={desiredLength} onChange={setDesiredLength} placeholder="30" type="number" />
              </div>
              <Input label="Additional Notes" value={additionalNotes} onChange={setAdditionalNotes}
                placeholder="Anything else — specific angle being tested, content bucket, etc." textarea rows={2} />
            </div>

            <Button variant="primary" size="lg" onClick={gradeScript} disabled={!canGrade || isGrading}>
              {isGrading ? "Grading..." : gradeHistory.length > 0 ? "Regrade Script" : "Grade Script"}
            </Button>
            {!canGrade && <p style={{ fontSize: 13, color: C.textTertiary, marginTop: 8 }}>Script needs at least 20 characters.</p>}

            {isGrading && (
              <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 20, height: 20, border: `2px solid ${C.accent}`, borderTopColor: "transparent", borderRadius: 10, animation: "spin 0.8s linear infinite" }} />
                <span style={{ fontSize: 14, color: C.textSecondary }}>Analyzing against 7 criteria{contextFilled > 0 ? " + client context" : ""}...</span>
              </div>
            )}
          </div>
        )}

        {/* ═══ RESULTS TAB ═══ */}
        {tab === "result" && result && (
          <div ref={resultRef} className="fade-in">
            <Verdict pass={result.verdict === "PASS"} score={result.overall_score} />

            {/* Meta pills */}
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
              {result.product && <span style={{ fontSize: 12, fontWeight: 500, color: C.textSecondary, background: C.surface3, padding: "4px 12px", borderRadius: 16 }}>{result.product}</span>}
              {result.script_type && <span style={{ fontSize: 12, fontWeight: 500, color: C.purple, background: C.purple + "15", padding: "4px 12px", borderRadius: 16 }}>{result.script_type}</span>}
              {result.estimated_seconds && <span style={{ fontSize: 12, fontWeight: 500, color: C.teal, background: C.teal + "15", padding: "4px 12px", borderRadius: 16 }}>~{result.estimated_seconds}s</span>}
              {gradeHistory.length > 1 && <span style={{ fontSize: 12, fontWeight: 500, color: C.accent, background: C.accent + "15", padding: "4px 12px", borderRadius: 16 }}>Grade #{gradeHistory.length}</span>}
            </div>

            {/* Scores */}
            <div style={{ background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}`, marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 14 }}>Score Overview</div>
              {CRITERIA.map(c => {
                const d = result.scores?.[c.key];
                return d ? <ScoreBar key={c.key} score={d.score} label={c.label} icon={c.icon} /> : null;
              })}
            </div>

            {/* Client Context Flags */}
            {result.client_context_flags?.length > 0 && (
              <div style={{
                background: C.orange + "08", borderRadius: 16, padding: 20,
                border: `1px solid ${C.orange}20`, marginBottom: 16,
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.orange, marginBottom: 12 }}>Context Flags</div>
                {result.client_context_flags.map((flag, i) => (
                  <div key={i} style={{ display: "flex", gap: 10, alignItems: "flex-start", marginBottom: i < result.client_context_flags.length - 1 ? 8 : 0 }}>
                    <span style={{ fontSize: 14, color: C.orange, marginTop: 1 }}>!</span>
                    <span style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.5 }}>{flag}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Competitor Differentiation */}
            {result.competitor_differentiation && (
              <div style={{
                background: C.card, borderRadius: 16, padding: 20,
                border: `1px solid ${C.border}`, marginBottom: 16,
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 8 }}>Competitor Differentiation</div>
                <div style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.6 }}>{result.competitor_differentiation}</div>
              </div>
            )}

            {/* Priority Fixes */}
            {result.verdict !== "PASS" && result.priority_fixes?.length > 0 && (
              <div style={{
                background: C.red + "08", borderRadius: 16, padding: 20,
                border: `1px solid ${C.red}20`, marginBottom: 24,
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.red, marginBottom: 12 }}>Priority Fixes</div>
                {result.priority_fixes.map((fix, i) => (
                  <div key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start", marginBottom: i < result.priority_fixes.length - 1 ? 10 : 0 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: C.red, background: C.red + "20", width: 22, height: 22, borderRadius: 11, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</span>
                    <span style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.5 }}>{fix}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Detailed Feedback */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 12 }}>Detailed Feedback</div>
              {CRITERIA.map((c, i) => {
                const d = result.scores?.[c.key];
                return d ? <FeedbackCard key={c.key} criterion={c} data={d} index={i} /> : null;
              })}
            </div>

            {/* Awareness & Desire */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              {result.awareness_check && (
                <div style={{ flex: 1, minWidth: 280, background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 10 }}>Awareness Check</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                    <span style={{ fontSize: 12, fontWeight: 600, color: C.purple, background: C.purple + "15", padding: "4px 12px", borderRadius: 16 }}>{(result.awareness_check.current_level || "").replace(/_/g, " ")}</span>
                    <span style={{ fontSize: 12, fontWeight: 600, color: result.awareness_check.appropriate ? C.green : C.orange }}>{result.awareness_check.appropriate ? "Appropriate" : "Needs adjustment"}</span>
                  </div>
                  <div style={{ fontSize: 13, color: C.textTertiary, lineHeight: 1.5 }}>{result.awareness_check.recommendation}</div>
                </div>
              )}
              {result.desire_check && (
                <div style={{ flex: 1, minWidth: 280, background: C.card, borderRadius: 16, padding: 20, border: `1px solid ${C.border}` }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 10 }}>Desire Alignment</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                    {result.desire_check.primary_desire && <span style={{ fontSize: 12, fontWeight: 600, color: C.pink, background: C.pink + "15", padding: "4px 12px", borderRadius: 16 }}>Primary: {result.desire_check.primary_desire}</span>}
                    {result.desire_check.supporting_desire && <span style={{ fontSize: 12, fontWeight: 600, color: C.teal, background: C.teal + "15", padding: "4px 12px", borderRadius: 16 }}>Supporting: {result.desire_check.supporting_desire}</span>}
                  </div>
                  <div style={{ fontSize: 13, color: C.textTertiary, lineHeight: 1.5 }}>{result.desire_check.congruent ? "Desire congruency across hook, body, and CTA." : result.desire_check.mismatches || "Mismatch detected."}</div>
                </div>
              )}
            </div>

            <div style={{ display: "flex", gap: 12 }}>
              <Button variant="primary" size="lg" onClick={revise}>{result.verdict === "PASS" ? "Revise Anyway" : "Revise & Regrade"}</Button>
              <Button variant="secondary" size="lg" onClick={resetAll}>New Client</Button>
            </div>
          </div>
        )}
      </div>

      <footer style={{ padding: "24px 28px", textAlign: "center", marginTop: 40 }}>
        <p style={{ fontSize: 12, color: C.textTertiary }}>Script Grader · Claude-Powered · D-DOUBLEU MEDIA</p>
      </footer>
    </div>
  );
}
