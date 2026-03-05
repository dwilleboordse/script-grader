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
// GRADING SYSTEM PROMPT
// ═══════════════════════════════════════════

const SYSTEM_PROMPT = `You are an elite Creative Strategist and Direct Response Copywriter with 20+ years of experience. You possess deep knowledge of Consumer/Buyer Psychology, Breakthrough Advertising (Eugene Schwartz), David Ogilvy's principles, and modern DTC creative methodologies.

Your job is to grade ad scripts across 7 criteria. Each criterion receives 1-10. Minimum 8/10 across ALL criteria to pass.

THE 7 CRITERIA:

1. HOOK QUALITY - Pattern interrupt, specificity, emotional charge, length (1-4 sec), audience targeting, phrasing variety. Red flags: generic openings, too long, no emotional trigger.

2. STORYTELLING & STRUCTURE - Clear narrative arc (Hook > Problem > Failed solutions > Product > Features-as-benefits > Social proof > Transformation > CTA), emotional escalation, show don't tell, pacing, transition quality. Red flags: no arc, feature dumping, flat energy, filler lines.

3. PERSONA ALIGNMENT - Persona specificity, language match, pain point accuracy, desire accuracy, scenario relatability, voice authenticity. Red flags: generic targeting, corporate language, mixed personas.

4. CURIOSITY LOOPS - Open loops, information gaps, micro-hooks every 5-8 seconds, payoff delivery, progressive revelation. Red flags: reveals everything upfront, no open loops, predictable structure, dead zones.

5. CORE HUMAN DESIRES - Status, Belonging, Security, Transformation, Freedom, Love, Health, Comfort, Self-Expression, Achievement. Check desire stacking, desire-product alignment, emotional depth, implicit vs explicit. Red flags: features only, desire mismatch, no emotional depth.

6. CREDIBILITY & TRUST - Social proof, specificity as proof, authority signals, risk reversal, objection handling, authenticity, demonstrated proof. Red flags: bold claims no proof, no social proof, too salesy.

7. CALL TO ACTION - Clarity, urgency/scarcity, desire alignment, offer strength, friction reduction, natural flow, value framing. Red flags: no CTA, generic CTA, disconnected from journey, no urgency.

SCORING: 8 = genuinely strong, would perform well. 7 = decent but clear room for improvement. 6 or below = needs significant work.

You MUST respond ONLY in valid JSON with this exact structure:
{
  "product": "detected product name",
  "script_type": "detected type",
  "estimated_seconds": 30,
  "target_persona": "detected persona description",
  "verdict": "PASS" or "FAIL",
  "overall_score": 7.5,
  "scores": {
    "hook_quality": { "score": 8, "working": "what works and why", "issues": "what falls short with specific line references", "rewrite": "specific rewrite suggestion" },
    "storytelling": { "score": 7, "working": "...", "issues": "...", "rewrite": "..." },
    "persona_alignment": { "score": 8, "working": "...", "issues": "...", "rewrite": "..." },
    "curiosity_loops": { "score": 6, "working": "...", "issues": "...", "rewrite": "..." },
    "core_desires": { "score": 7, "working": "...", "issues": "...", "rewrite": "..." },
    "credibility": { "score": 8, "working": "...", "issues": "...", "rewrite": "..." },
    "cta": { "score": 7, "working": "...", "issues": "...", "rewrite": "..." }
  },
  "priority_fixes": [
    "Most critical fix with specific instruction",
    "Second priority fix",
    "Third priority fix"
  ],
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
  }
}

Be direct and specific. Reference specific lines from the script. Provide concrete rewrites. Think like a media buyer who needs to spend money on this. Grade against the best DTC ads, not just "acceptable."`;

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

function Input({ label, value, onChange, placeholder, type = "text", textarea, rows = 3 }) {
  const shared = {
    width: "100%", fontFamily: "inherit", fontSize: 14, color: C.text,
    background: C.surface2, border: `1px solid ${C.border}`, borderRadius: 10,
    padding: "12px 16px", outline: "none", transition: "border-color 0.2s ease",
  };
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: C.textSecondary, marginBottom: 6 }}>{label}</label>}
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

function Select({ label, value, onChange, options }) {
  return (
    <div style={{ marginBottom: 14 }}>
      {label && <label style={{ display: "block", fontSize: 12, fontWeight: 500, color: C.textSecondary, marginBottom: 6 }}>{label}</label>}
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
        <div style={{
          height: "100%", borderRadius: 3, width: `${pct}%`,
          background: color, transition: "width 0.6s ease",
        }} />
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
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 24,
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
        transition: "background 0.15s ease",
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 18 }}>{criterion.icon}</span>
          <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: "-0.02em" }}>{criterion.label}</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 17, fontWeight: 700, color, letterSpacing: "-0.02em" }}>{data.score}/10</span>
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

// ═══════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════

export default function App() {
  const [script, setScript] = useState("");
  const [productName, setProductName] = useState("");
  const [persona, setPersona] = useState("");
  const [awareness, setAwareness] = useState("");
  const [scriptType, setScriptType] = useState("");
  const [platform, setPlatform] = useState("");
  const [desiredLength, setDesiredLength] = useState("");
  const [additionalContext, setAdditionalContext] = useState("");

  const [isGrading, setIsGrading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [gradeHistory, setGradeHistory] = useState([]);

  const resultRef = useRef(null);

  const canGrade = script.trim().length > 20;

  const buildUserMessage = () => {
    let msg = `GRADE THIS AD SCRIPT:\n\n---\n${script.trim()}\n---\n`;
    if (productName) msg += `\nProduct: ${productName}`;
    if (persona) msg += `\nTarget Persona: ${persona}`;
    if (awareness) msg += `\nMarket Awareness Level: ${awareness.replace("_", "-")}`;
    if (scriptType) msg += `\nScript Type: ${scriptType.toUpperCase()}`;
    if (platform) msg += `\nPlatform: ${platform}`;
    if (desiredLength) msg += `\nDesired Length: ${desiredLength}s`;
    if (additionalContext) msg += `\nAdditional Context: ${additionalContext}`;
    if (gradeHistory.length > 0) {
      const prev = gradeHistory[gradeHistory.length - 1];
      msg += `\n\nTHIS IS A RESUBMISSION. Previous overall score was ${prev.overall_score}/10. Previous verdict: ${prev.verdict}. Note what specifically improved or declined compared to previous version.`;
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
      if (!text) throw new Error("Empty response from Claude.");
      const parsed = JSON.parse(text);
      setResult(parsed);
      setGradeHistory(prev => [...prev, parsed]);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    } catch (e) { setError(e.message); }
    setIsGrading(false);
  };

  const reset = () => {
    setScript(""); setProductName(""); setPersona(""); setAwareness("");
    setScriptType(""); setPlatform(""); setDesiredLength(""); setAdditionalContext("");
    setResult(null); setError(null); setGradeHistory([]);
  };

  const revise = () => {
    setResult(null); setError(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div style={{ background: C.bg, minHeight: "100vh", color: C.text }}>
      <style>{globalCSS}</style>

      {/* NAV */}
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
            {result && <Button variant="primary" size="sm" onClick={revise}>Revise & Regrade</Button>}
            {(result || script) && <Button variant="ghost" size="sm" onClick={reset}>Reset</Button>}
          </div>
        </div>
      </nav>

      {/* ERROR */}
      {error && (
        <div style={{ background: C.red + "10", borderBottom: `1px solid ${C.red}25`, padding: "12px 28px" }}>
          <div style={{ maxWidth: 900, margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: 13, color: C.red }}>{error}</span>
            <Button variant="ghost" size="sm" onClick={() => setError(null)}>Dismiss</Button>
          </div>
        </div>
      )}

      <div style={{ maxWidth: 900, margin: "0 auto", padding: "40px 28px" }}>

        {/* INPUT FORM */}
        {!result && (
          <div className="fade-in">
            <h1 style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-0.03em", marginBottom: 4 }}>
              Grade your script
            </h1>
            <p style={{ fontSize: 15, color: C.textSecondary, marginBottom: 32, lineHeight: 1.5 }}>
              Paste your ad script below. Every criterion needs 8/10 to pass.
              {gradeHistory.length > 0 && <span style={{ color: C.accent }}> This will be regrade #{gradeHistory.length + 1}.</span>}
            </p>

            <Input label="Ad Script" value={script} onChange={setScript}
              placeholder="Paste your full ad script here..." textarea rows={12} />

            <div style={{
              background: C.card, borderRadius: 16, padding: 20,
              border: `1px solid ${C.border}`, marginBottom: 20,
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 14 }}>Context (optional — improves accuracy)</div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 12px" }}>
                <Input label="Product Name" value={productName} onChange={setProductName} placeholder="e.g. Glow Serum" />
                <Input label="Desired Length (seconds)" value={desiredLength} onChange={setDesiredLength} placeholder="e.g. 30" type="number" />
              </div>
              <Input label="Target Persona" value={persona} onChange={setPersona}
                placeholder="e.g. Women 25-40, dealing with dark spots, tried multiple products" />
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0 10px" }}>
                <Select label="Awareness Level" value={awareness} onChange={setAwareness} options={AWARENESS_LEVELS} />
                <Select label="Script Type" value={scriptType} onChange={setScriptType} options={SCRIPT_TYPES} />
                <Select label="Platform" value={platform} onChange={setPlatform} options={PLATFORMS} />
              </div>
              <Input label="Additional Context" value={additionalContext} onChange={setAdditionalContext}
                placeholder="Customer reviews, competitor insights, content angle..." textarea rows={2} />
            </div>

            <Button variant="primary" size="lg" onClick={gradeScript} disabled={!canGrade || isGrading}>
              {isGrading ? "Grading..." : gradeHistory.length > 0 ? "Regrade Script" : "Grade Script"}
            </Button>
            {!canGrade && <p style={{ fontSize: 13, color: C.textTertiary, marginTop: 8 }}>Script needs at least 20 characters.</p>}

            {isGrading && (
              <div style={{ marginTop: 24, display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 20, height: 20, border: `2px solid ${C.accent}`, borderTopColor: "transparent", borderRadius: 10, animation: "spin 0.8s linear infinite" }} />
                <span style={{ fontSize: 14, color: C.textSecondary }}>Analyzing script against 7 criteria...</span>
              </div>
            )}
          </div>
        )}

        {/* RESULTS */}
        {result && (
          <div ref={resultRef} className="fade-in">
            {/* Verdict */}
            <Verdict pass={result.verdict === "PASS"} score={result.overall_score} />

            {/* Meta info */}
            <div style={{
              display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24,
            }}>
              {result.product && (
                <span style={{ fontSize: 12, fontWeight: 500, color: C.textSecondary, background: C.surface3, padding: "4px 12px", borderRadius: 16 }}>
                  {result.product}
                </span>
              )}
              {result.script_type && (
                <span style={{ fontSize: 12, fontWeight: 500, color: C.purple, background: C.purple + "15", padding: "4px 12px", borderRadius: 16 }}>
                  {result.script_type}
                </span>
              )}
              {result.estimated_seconds && (
                <span style={{ fontSize: 12, fontWeight: 500, color: C.teal, background: C.teal + "15", padding: "4px 12px", borderRadius: 16 }}>
                  ~{result.estimated_seconds}s
                </span>
              )}
              {result.target_persona && (
                <span style={{ fontSize: 12, fontWeight: 500, color: C.textSecondary, background: C.surface3, padding: "4px 12px", borderRadius: 16, maxWidth: 400, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                  {result.target_persona}
                </span>
              )}
              {gradeHistory.length > 1 && (
                <span style={{ fontSize: 12, fontWeight: 500, color: C.accent, background: C.accent + "15", padding: "4px 12px", borderRadius: 16 }}>
                  Grade #{gradeHistory.length}
                </span>
              )}
            </div>

            {/* Score Overview */}
            <div style={{
              background: C.card, borderRadius: 16, padding: 20,
              border: `1px solid ${C.border}`, marginBottom: 24,
            }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 14 }}>Score Overview</div>
              {CRITERIA.map(c => {
                const d = result.scores?.[c.key];
                return d ? <ScoreBar key={c.key} score={d.score} label={c.label} icon={c.icon} /> : null;
              })}
            </div>

            {/* Priority Fixes */}
            {result.verdict !== "PASS" && result.priority_fixes?.length > 0 && (
              <div style={{
                background: C.red + "08", borderRadius: 16, padding: 20,
                border: `1px solid ${C.red}20`, marginBottom: 24,
              }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: C.red, marginBottom: 12 }}>Priority Fixes</div>
                {result.priority_fixes.map((fix, i) => (
                  <div key={i} style={{
                    display: "flex", gap: 12, alignItems: "flex-start",
                    marginBottom: i < result.priority_fixes.length - 1 ? 10 : 0,
                  }}>
                    <span style={{
                      fontSize: 12, fontWeight: 700, color: C.red,
                      background: C.red + "20", width: 22, height: 22,
                      borderRadius: 11, display: "flex", alignItems: "center",
                      justifyContent: "center", flexShrink: 0, marginTop: 1,
                    }}>{i + 1}</span>
                    <span style={{ fontSize: 13, color: C.textSecondary, lineHeight: 1.5 }}>{fix}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Detailed Feedback */}
            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 12 }}>Detailed Feedback (click to expand)</div>
              {CRITERIA.map((c, i) => {
                const d = result.scores?.[c.key];
                return d ? <FeedbackCard key={c.key} criterion={c} data={d} index={i} /> : null;
              })}
            </div>

            {/* Awareness & Desire Checks */}
            <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginBottom: 24 }}>
              {result.awareness_check && (
                <div style={{
                  flex: 1, minWidth: 280, background: C.card, borderRadius: 16,
                  padding: 20, border: `1px solid ${C.border}`,
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 10 }}>Awareness Check</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
                    <span style={{
                      fontSize: 12, fontWeight: 600, color: C.purple,
                      background: C.purple + "15", padding: "4px 12px", borderRadius: 16,
                    }}>
                      {(result.awareness_check.current_level || "").replace(/_/g, " ")}
                    </span>
                    <span style={{
                      fontSize: 12, fontWeight: 600,
                      color: result.awareness_check.appropriate ? C.green : C.orange,
                    }}>
                      {result.awareness_check.appropriate ? "Appropriate" : "Needs adjustment"}
                    </span>
                  </div>
                  <div style={{ fontSize: 13, color: C.textTertiary, lineHeight: 1.5 }}>
                    {result.awareness_check.recommendation}
                  </div>
                </div>
              )}

              {result.desire_check && (
                <div style={{
                  flex: 1, minWidth: 280, background: C.card, borderRadius: 16,
                  padding: 20, border: `1px solid ${C.border}`,
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: C.textSecondary, marginBottom: 10 }}>Desire Alignment</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                    {result.desire_check.primary_desire && (
                      <span style={{ fontSize: 12, fontWeight: 600, color: C.pink, background: C.pink + "15", padding: "4px 12px", borderRadius: 16 }}>
                        Primary: {result.desire_check.primary_desire}
                      </span>
                    )}
                    {result.desire_check.supporting_desire && (
                      <span style={{ fontSize: 12, fontWeight: 600, color: C.teal, background: C.teal + "15", padding: "4px 12px", borderRadius: 16 }}>
                        Supporting: {result.desire_check.supporting_desire}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 13, color: C.textTertiary, lineHeight: 1.5 }}>
                    {result.desire_check.congruent
                      ? "Desire congruency across hook, body, and CTA."
                      : result.desire_check.mismatches || "Desire mismatch detected."}
                  </div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div style={{ display: "flex", gap: 12 }}>
              <Button variant="primary" size="lg" onClick={revise}>
                {result.verdict === "PASS" ? "Revise Anyway" : "Revise & Regrade"}
              </Button>
              <Button variant="secondary" size="lg" onClick={reset}>Start New</Button>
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
