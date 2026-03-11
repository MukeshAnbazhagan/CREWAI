import { useState } from "react";

const C = {
  bg: "#F8FAFC",
  card: "#FFFFFF",
  border: "#E2E8F0",
  accent: "#1E40AF",
  accentLight: "#EFF6FF",
  accentBorder: "#BFDBFE",
  orange: "#C2410C",
  orangeLight: "#FFF7ED",
  orangeBorder: "#FED7AA",
  green: "#047857",
  greenLight: "#F0FDF4",
  greenBorder: "#BBF7D0",
  yellow: "#92400E",
  yellowLight: "#FFFBEB",
  yellowBorder: "#FCD34D",
  purple: "#6D28D9",
  purpleLight: "#F5F3FF",
  purpleBorder: "#DDD6FE",
  red: "#DC2626",
  redLight: "#FEF2F2",
  redBorder: "#FECACA",
  text: "#0F172A",
  textMid: "#334155",
  textMuted: "#64748B",
  textLight: "#94A3B8",
};

const Pill = ({ children, color, bg, border, size = "md" }) => (
  <span style={{
    background: bg, border: `1px solid ${border}`, borderRadius: 20,
    padding: size === "sm" ? "2px 10px" : "4px 14px",
    fontSize: size === "sm" ? 11 : 12, fontWeight: 700, color,
    letterSpacing: "0.3px", whiteSpace: "nowrap", display: "inline-block",
  }}>{children}</span>
);

const steps = [
  {
    id: "detect",
    number: "01",
    icon: "🔍",
    title: "Disruption Detected",
    tagline: "The system spots a problem before your team does",
    color: C.orange,
    lightBg: C.orangeLight,
    border: C.orangeBorder,
    what: "Continuously monitors port feeds, news sources, weather data, and logistics alerts in real time. The moment a disruption is identified — strike, delay, weather, customs hold — the system instantly calculates the impact on your active shipments.",
    withoutSystem: "A team member manually scans news, calls the port, and tries to piece together what it means for each shipment.",
    withSystem: "Detected automatically within minutes. Impact calculated. Recovery triggered — with zero manual effort.",
    highlights: ["Real-time monitoring across multiple sources", "Instant impact assessment on active shipments", "Automatic trigger — no human needed to start recovery"],
    suryavani: null,
  },
  {
    id: "routes",
    number: "02",
    icon: "🗺️",
    title: "Alternative Routes Found",
    tagline: "Options identified instantly — not hours later",
    color: C.accent,
    lightBg: C.accentLight,
    border: C.accentBorder,
    what: "Queries a network of pre-approved logistics partners and carrier databases to find the best alternative routes. Evaluates every option by cost, delivery time, and reliability — all within seconds.",
    withoutSystem: "Logistics coordinator spends hours on the phone calling carriers, comparing quotes manually.",
    withSystem: "Alternative routes shortlisted automatically. Best option pre-selected based on your business rules.",
    highlights: ["Searches across all approved logistics partners", "Ranks options by cost, speed, and reliability", "Applies your business constraints automatically"],
    suryavani: null,
  },
  {
    id: "docs",
    number: "03",
    icon: "📋",
    title: "Documents Prepared Automatically",
    tagline: "All paperwork ready before you even ask",
    color: C.yellow,
    lightBg: C.yellowLight,
    border: C.yellowBorder,
    what: "Reads your existing shipping contracts, identifies whether the route change is legally permitted, extracts the relevant clauses, and drafts all required documents for the new route — ready for submission.",
    withoutSystem: "Legal or operations team manually reviews contracts, drafts diversion documents, and prepares customs files. Takes hours, prone to errors.",
    withSystem: "Contracts reviewed, documents drafted, and legal validation completed automatically. Human just approves.",
    highlights: ["Reads and understands your existing contracts", "Validates whether the change is legally permitted", "Drafts all required diversion documents", "Exports submission-ready files instantly"],
    suryavani: true,
    suryavaniLabel: "Powered by Suryavani document intelligence",
  },
  {
    id: "negotiate",
    number: "04",
    icon: "🤝",
    title: "Carrier Negotiated Within Budget",
    tagline: "Best deal secured — automatically, within your limits",
    color: C.accent,
    lightBg: C.accentLight,
    border: C.accentBorder,
    what: "Sends bid requests to pre-approved carriers for the new route segment. Compares all responses, remembers the full negotiation history within the session, and selects the best offer that fits within your approved cost threshold.",
    withoutSystem: "Procurement team negotiates manually, often under time pressure, sometimes accepting higher costs due to urgency.",
    withSystem: "Bids collected, compared, and best option selected — all within your pre-defined budget cap.",
    highlights: ["Sends bids to multiple approved carriers simultaneously", "Selects best offer within your cost limit", "Hard stop if no option fits — escalates to human"],
    suryavani: false,
  },
  {
    id: "plan",
    number: "05",
    icon: "📊",
    title: "Recovery Plan Compiled",
    tagline: "Everything in one place, ready for your approval",
    color: C.green,
    lightBg: C.greenLight,
    border: C.greenBorder,
    what: "Pulls together every output — disruption analysis, alternative route, validated documents, and confirmed carrier — into a single clear recovery plan. Calculates total cost impact and generates a professional summary for the operator.",
    withoutSystem: "Coordinator manually consolidates information from multiple people and systems into a report. Takes time, information gets lost.",
    withSystem: "Complete recovery plan compiled in seconds. One document, all the facts, ready for a single decision.",
    highlights: ["All agent outputs compiled into one plan", "Total cost impact clearly calculated", "Document attachments included and ready", "Generated as a shareable report"],
    suryavani: true,
    suryavaniLabel: "Report generated by Suryavani",
  },
];

function StepCard({ step, isOpen, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        background: C.card,
        border: `1px solid ${isOpen ? step.color + "55" : C.border}`,
        borderLeft: `4px solid ${step.color}`,
        borderRadius: 10,
        padding: "18px 22px",
        cursor: "pointer",
        transition: "all 0.2s",
        boxShadow: isOpen ? `0 6px 24px ${step.color}12` : "0 1px 4px rgba(0,0,0,0.05)",
      }}
    >
      {/* Header row */}
      <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <div style={{
          background: `${step.color}12`, border: `1px solid ${step.color}30`,
          borderRadius: 6, padding: "4px 12px",
          fontSize: 11, fontWeight: 800, color: step.color, letterSpacing: "1.5px",
          flexShrink: 0,
        }}>STEP {step.number}</div>

        <span style={{ fontSize: 22 }}>{step.icon}</span>

        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 16, color: C.text }}>{step.title}</div>
          <div style={{ fontSize: 13, color: C.textMuted, marginTop: 2, fontStyle: "italic" }}>{step.tagline}</div>
        </div>

        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {step.suryavani && (
            <Pill color={C.yellow} bg={C.yellowLight} border={C.yellowBorder} size="sm">⚡ Suryavani</Pill>
          )}
          <span style={{ color: C.textLight, fontSize: 13 }}>{isOpen ? "▲" : "▼"}</span>
        </div>
      </div>

      {/* Expanded body */}
      {isOpen && (
        <div style={{ marginTop: 20, borderTop: `1px solid ${C.border}`, paddingTop: 20 }}>

          {/* What it does */}
          <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.8, margin: "0 0 20px" }}>
            {step.what}
          </p>

          {/* Before / After */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
            <div style={{
              background: C.redLight, border: `1px solid ${C.redBorder}`,
              borderRadius: 8, padding: "14px 16px",
            }}>
              <div style={{ fontWeight: 700, fontSize: 11, color: C.red, marginBottom: 8, textTransform: "uppercase", letterSpacing: "1px" }}>
                ❌ Without This System
              </div>
              <p style={{ fontSize: 12, color: "#7F1D1D", lineHeight: 1.7, margin: 0 }}>
                {step.withoutSystem}
              </p>
            </div>
            <div style={{
              background: C.greenLight, border: `1px solid ${C.greenBorder}`,
              borderRadius: 8, padding: "14px 16px",
            }}>
              <div style={{ fontWeight: 700, fontSize: 11, color: C.green, marginBottom: 8, textTransform: "uppercase", letterSpacing: "1px" }}>
                ✅ With This System
              </div>
              <p style={{ fontSize: 12, color: "#14532D", lineHeight: 1.7, margin: 0 }}>
                {step.withSystem}
              </p>
            </div>
          </div>

          {/* Highlights */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: step.suryavani ? 16 : 0 }}>
            {step.highlights.map((h, i) => (
              <div key={i} style={{
                display: "flex", alignItems: "center", gap: 7,
                background: step.lightBg, border: `1px solid ${step.border}`,
                borderRadius: 6, padding: "6px 12px",
              }}>
                <span style={{ color: step.color, fontSize: 11, flexShrink: 0 }}>✓</span>
                <span style={{ fontSize: 12, color: C.textMid, fontWeight: 500 }}>{h}</span>
              </div>
            ))}
          </div>

          {/* Suryavani note */}
          {step.suryavani && (
            <div style={{
              marginTop: 14,
              background: C.yellowLight, border: `1px solid ${C.yellowBorder}`,
              borderLeft: `3px solid ${C.yellow}`,
              borderRadius: 6, padding: "12px 16px",
              display: "flex", alignItems: "center", gap: 10,
            }}>
              <span style={{ fontSize: 20 }}>⚡</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 12, color: C.yellow }}>{step.suryavaniLabel}</div>
                <div style={{ fontSize: 12, color: C.textMuted, marginTop: 2 }}>
                  This step uses your existing Suryavani system — no new tools required.
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

const benefits = [
  { icon: "⚡", title: "Hours → Minutes", desc: "Recovery decisions that took a full day now happen in under 10 minutes", color: C.orange },
  { icon: "📄", title: "Zero Paperwork Errors", desc: "Documents auto-generated from your actual contracts — no manual drafting", color: C.accent },
  { icon: "💰", title: "Cost Controlled", desc: "Carrier selection always stays within your approved budget — enforced automatically", color: C.green },
  { icon: "👤", title: "Human Always in Control", desc: "System proposes. Human approves. Nothing executes without your sign-off", color: C.purple },
  { icon: "🔁", title: "Works for Any Disruption", desc: "Strikes, weather, customs delays, political events — same system handles all", color: C.yellow },
  { icon: "📦", title: "Built for Critical Cargo", desc: "Especially valuable for time-sensitive shipments where delays have real consequences", color: C.red },
];

export default function App() {
  const [openStep, setOpenStep] = useState(null);
  const [approval, setApproval] = useState(null);
  const [tab, setTab] = useState("how");

  const toggle = (id) => setOpenStep(openStep === id ? null : id);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", color: C.text, padding: "40px 20px 80px" }}>
      <div style={{ maxWidth: 880, margin: "0 auto" }}>

        {/* ── HERO ── */}
        <div style={{ marginBottom: 40 }}>
          <Pill color={C.accent} bg={C.accentLight} border={C.accentBorder}>AI-Powered Supply Chain Recovery</Pill>

          <h1 style={{ fontSize: "clamp(26px, 5vw, 42px)", fontWeight: 900, margin: "16px 0 10px", lineHeight: 1.15, color: C.text }}>
            When a shipment hits a problem,<br />
            <span style={{ color: C.orange }}>the system fixes it — automatically.</span>
          </h1>

          <p style={{ fontSize: 15, color: C.textMuted, lineHeight: 1.8, maxWidth: 640, margin: "0 0 24px" }}>
            A multi-agent AI system that detects logistics disruptions, prepares all required documents, negotiates with carriers, and hands a ready-to-approve recovery plan to your team — in minutes, not hours.
          </p>

          {/* Problem statement */}
          <div style={{
            background: C.orangeLight, border: `1px solid ${C.orangeBorder}`,
            borderLeft: `4px solid ${C.orange}`,
            borderRadius: 8, padding: "16px 20px",
            display: "flex", gap: 14, alignItems: "flex-start",
          }}>
            <span style={{ fontSize: 22 }}>⚠️</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: 14, color: C.orange, marginBottom: 4 }}>The Problem This Solves</div>
              <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.75, margin: 0 }}>
                When a port strike, weather event, or customs delay hits a shipment, your team scrambles — calling carriers, reviewing contracts, drafting documents, and making decisions under pressure with incomplete information. <strong>This system does all of that automatically</strong>, and only asks your team for a final yes or no.
              </p>
            </div>
          </div>
        </div>

        {/* ── TABS ── */}
        <div style={{ display: "flex", borderBottom: `2px solid ${C.border}`, marginBottom: 28 }}>
          {[
            { id: "how", label: "How It Works" },
            { id: "value", label: "What It Delivers" },
            { id: "flow", label: "System Overview" },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: "transparent", border: "none",
              borderBottom: tab === t.id ? `2px solid ${C.accent}` : "2px solid transparent",
              marginBottom: -2, padding: "10px 22px",
              fontSize: 13, fontWeight: tab === t.id ? 700 : 500,
              color: tab === t.id ? C.accent : C.textMuted,
              cursor: "pointer",
            }}>{t.label}</button>
          ))}
        </div>

        {/* ══ TAB: HOW IT WORKS ══ */}
        {tab === "how" && (
          <div>
            <p style={{ fontSize: 13, color: C.textMuted, marginBottom: 20, lineHeight: 1.7 }}>
              The system runs <strong>5 automated steps</strong> and then hands the result to a human for final approval. Click any step to see exactly what happens and why it matters.
            </p>

            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              {steps.map((step, idx) => (
                <div key={step.id}>
                  <StepCard step={step} isOpen={openStep === step.id} onToggle={() => toggle(step.id)} />
                  {idx < steps.length - 1 && (
                    <div style={{ display: "flex", justifyContent: "center", height: 28 }}>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                        <div style={{ width: 1, height: 18, background: `${steps[idx + 1].color}44` }} />
                        <div style={{ width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: `5px solid ${steps[idx + 1].color}66` }} />
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Arrow to approval */}
            <div style={{ display: "flex", justifyContent: "center", height: 28 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <div style={{ width: 1, height: 18, background: `${C.purple}44` }} />
                <div style={{ width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: `5px solid ${C.purple}66` }} />
              </div>
            </div>

            {/* Human approval */}
            <div style={{
              background: C.card,
              border: `1px solid ${approval === "approved" ? C.green + "55" : approval === "rejected" ? C.red + "44" : C.border}`,
              borderLeft: `4px solid ${C.purple}`,
              borderRadius: 10, padding: "22px 24px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18, flexWrap: "wrap" }}>
                <div style={{
                  background: `${C.purple}12`, border: `1px solid ${C.purple}30`,
                  borderRadius: 6, padding: "4px 12px",
                  fontSize: 11, fontWeight: 800, color: C.purple, letterSpacing: "1.5px",
                }}>STEP 06</div>
                <span style={{ fontSize: 22 }}>👤</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 800, fontSize: 16, color: C.text }}>Your Team Approves</div>
                  <div style={{ fontSize: 13, color: C.textMuted, fontStyle: "italic", marginTop: 2 }}>One click to execute the full recovery plan</div>
                </div>
              </div>

              <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.8, margin: "0 0 18px" }}>
                The system presents a complete recovery plan — alternative route, confirmed carrier, cost impact, and all prepared documents — in a single summary. Your operator reviews it and makes one decision: <strong>approve or reject</strong>.
              </p>

              {/* Plan summary */}
              <div style={{
                background: "#F8FAFC", border: `1px solid ${C.border}`,
                borderRadius: 8, padding: "16px 20px", marginBottom: 20,
              }}>
                <div style={{ fontWeight: 700, fontSize: 12, color: C.textMuted, marginBottom: 12, textTransform: "uppercase", letterSpacing: "1px" }}>Recovery Plan Summary</div>
                {[
                  { label: "New Route", value: "Alternative port identified and confirmed", icon: "🗺️" },
                  { label: "Carrier", value: "Best available carrier selected within budget", icon: "🚛" },
                  { label: "Extra Cost", value: "Calculated and shown clearly against approved limit", icon: "💰" },
                  { label: "Documents", value: "All required files prepared and attached", icon: "📋" },
                  { label: "Legal Status", value: "Route change validated against your contracts", icon: "✅" },
                ].map((row, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "flex-start", gap: 12,
                    padding: "8px 0",
                    borderBottom: i < 4 ? `1px solid ${C.border}` : "none",
                  }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>{row.icon}</span>
                    <div style={{ flex: 1 }}>
                      <span style={{ fontWeight: 700, fontSize: 13, color: C.text }}>{row.label} — </span>
                      <span style={{ fontSize: 13, color: C.textMid }}>{row.value}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                <button onClick={() => setApproval("approved")} style={{
                  background: approval === "approved" ? C.green : C.greenLight,
                  border: `1.5px solid ${C.green}`,
                  color: approval === "approved" ? "#fff" : C.green,
                  borderRadius: 8, padding: "11px 32px",
                  cursor: "pointer", fontSize: 14, fontWeight: 700, transition: "all 0.2s",
                }}>✓ Approve & Execute</button>
                <button onClick={() => setApproval("rejected")} style={{
                  background: approval === "rejected" ? C.red : C.redLight,
                  border: `1.5px solid ${C.red}`,
                  color: approval === "rejected" ? "#fff" : C.red,
                  borderRadius: 8, padding: "11px 32px",
                  cursor: "pointer", fontSize: 14, fontWeight: 700, transition: "all 0.2s",
                }}>✕ Reject</button>
              </div>

              {approval === "rejected" && (
                <div style={{
                  marginTop: 14, background: C.yellowLight, border: `1px solid ${C.yellowBorder}`,
                  borderRadius: 6, padding: "12px 16px", fontSize: 13, color: C.yellow,
                }}>
                  ↩ <strong>System loops back</strong> — searches for alternative carrier options and returns with a revised plan
                </div>
              )}
            </div>

            {/* Post-approval execution */}
            {approval === "approved" && (
              <>
                <div style={{ display: "flex", justifyContent: "center", height: 28 }}>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ width: 1, height: 18, background: `${C.green}44` }} />
                    <div style={{ width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: `5px solid ${C.green}66` }} />
                  </div>
                </div>
                <div style={{
                  background: C.greenLight, border: `1px solid ${C.greenBorder}`,
                  borderLeft: `4px solid ${C.green}`,
                  borderRadius: 10, padding: "22px 24px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 16 }}>
                    <div style={{
                      background: `${C.green}12`, border: `1px solid ${C.green}30`,
                      borderRadius: 6, padding: "4px 12px",
                      fontSize: 11, fontWeight: 800, color: C.green, letterSpacing: "1.5px",
                    }}>STEP 07</div>
                    <span style={{ fontSize: 22 }}>🚀</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 16, color: C.text }}>Everything Executes Automatically</div>
                      <div style={{ fontSize: 13, color: C.textMuted, fontStyle: "italic", marginTop: 2 }}>From one approval to full execution — instantly</div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                    {[
                      { icon: "📡", text: "New route instruction sent to carrier" },
                      { icon: "🏛️", text: "Destination port authority notified" },
                      { icon: "📍", text: "Live shipment tracking updated" },
                      { icon: "📋", text: "All documents submitted automatically" },
                      { icon: "🔔", text: "All stakeholders notified" },
                      { icon: "🗂️", text: "Full audit trail saved for records" },
                    ].map((item, i) => (
                      <div key={i} style={{
                        background: "#fff", border: "1px solid #BBF7D0",
                        borderRadius: 8, padding: "12px 14px",
                        display: "flex", alignItems: "center", gap: 10,
                      }}>
                        <span style={{ fontSize: 18 }}>{item.icon}</span>
                        <span style={{ fontSize: 12, color: C.textMid, fontWeight: 500 }}>{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* ══ TAB: WHAT IT DELIVERS ══ */}
        {tab === "value" && (
          <div>
            {/* Key benefits grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 14, marginBottom: 32 }}>
              {benefits.map((b, i) => (
                <div key={i} style={{
                  background: C.card, border: `1px solid ${C.border}`,
                  borderLeft: `4px solid ${b.color}`,
                  borderRadius: 8, padding: "18px 20px",
                  boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
                }}>
                  <div style={{ fontSize: 28, marginBottom: 10 }}>{b.icon}</div>
                  <div style={{ fontWeight: 800, fontSize: 15, color: C.text, marginBottom: 6 }}>{b.title}</div>
                  <div style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.6 }}>{b.desc}</div>
                </div>
              ))}
            </div>

            {/* Who benefits */}
            <div style={{
              background: C.card, border: `1px solid ${C.border}`,
              borderRadius: 10, padding: "24px 26px", marginBottom: 20,
            }}>
              <div style={{ fontWeight: 800, fontSize: 15, color: C.text, marginBottom: 18 }}>Who Benefits From This</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 14 }}>
                {[
                  { role: "Operations Team", value: "No more manual firefighting when disruptions hit. The system handles the first 90% automatically.", icon: "⚙️" },
                  { role: "Logistics Managers", value: "Full visibility into every recovery decision, with a clear audit trail of what happened and why.", icon: "📊" },
                  { role: "Finance Team", value: "Cost impact calculated upfront before any decision is made. Budget limits enforced automatically.", icon: "💰" },
                  { role: "Compliance & Legal", value: "Contracts checked automatically before any route change. Diversion only proceeds if it's legally permitted.", icon: "⚖️" },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: C.accentLight, border: `1px solid ${C.accentBorder}`,
                    borderRadius: 8, padding: "14px 16px",
                  }}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{item.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: C.accent, marginBottom: 6 }}>{item.role}</div>
                    <div style={{ fontSize: 12, color: C.textMid, lineHeight: 1.6 }}>{item.value}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* When it kicks in */}
            <div style={{
              background: C.card, border: `1px solid ${C.border}`,
              borderRadius: 10, padding: "24px 26px",
            }}>
              <div style={{ fontWeight: 800, fontSize: 15, color: C.text, marginBottom: 6 }}>When Does This System Activate?</div>
              <p style={{ fontSize: 13, color: C.textMuted, marginBottom: 16, lineHeight: 1.7 }}>
                Any disruption that threatens a shipment's delivery window triggers the system. Examples include:
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
                {[
                  { icon: "⚡", label: "Port Strikes" },
                  { icon: "🌊", label: "Weather Events" },
                  { icon: "🏛️", label: "Customs Delays" },
                  { icon: "🚧", label: "Route Blockages" },
                  { icon: "📋", label: "Regulatory Holds" },
                  { icon: "🔒", label: "Political Disruptions" },
                ].map((item, i) => (
                  <div key={i} style={{
                    background: "#F8FAFC", border: `1px solid ${C.border}`,
                    borderRadius: 6, padding: "12px 14px", textAlign: "center",
                  }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{item.icon}</div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: C.textMid }}>{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══ TAB: SYSTEM OVERVIEW ══ */}
        {tab === "flow" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* High level architecture */}
            <div style={{
              background: C.card, border: `1px solid ${C.border}`,
              borderRadius: 10, padding: "22px 24px",
            }}>
              <div style={{ fontWeight: 800, fontSize: 15, color: C.text, marginBottom: 6 }}>What's Under the Hood</div>
              <p style={{ fontSize: 13, color: C.textMuted, lineHeight: 1.7, margin: "0 0 20px" }}>
                The system uses <strong>4 specialised AI agents</strong>, each with a distinct job. They work in sequence, passing outputs to the next agent — like a well-trained operations team that never sleeps.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12 }}>
                {[
                  { icon: "🛰️", name: "Monitoring Agent", role: "Watches external data sources. Detects disruptions and assesses impact on active shipments.", color: C.orange },
                  { icon: "🗺️", name: "Route Agent", role: "Identifies the best alternative routes and ports from your approved logistics network.", color: C.accent },
                  { icon: "📋", name: "Document Agent", role: "Reviews contracts, validates legality, and prepares all required diversion paperwork.", color: C.yellow },
                  { icon: "🤝", name: "Negotiation Agent", role: "Gets bids from approved carriers, compares options, and selects the best deal within budget.", color: C.accent },
                ].map((a, i) => (
                  <div key={i} style={{
                    background: "#F8FAFC", border: `1px solid ${C.border}`,
                    borderLeft: `3px solid ${a.color}`,
                    borderRadius: 8, padding: "14px 16px",
                  }}>
                    <div style={{ fontSize: 24, marginBottom: 8 }}>{a.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: a.color, marginBottom: 5 }}>{a.name}</div>
                    <div style={{ fontSize: 12, color: C.textMid, lineHeight: 1.6 }}>{a.role}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Human in the loop */}
            <div style={{
              background: C.purpleLight, border: `1px solid ${C.purpleBorder}`,
              borderLeft: `4px solid ${C.purple}`,
              borderRadius: 10, padding: "20px 24px",
              display: "flex", gap: 16, alignItems: "flex-start",
            }}>
              <span style={{ fontSize: 28 }}>👤</span>
              <div>
                <div style={{ fontWeight: 800, fontSize: 14, color: C.purple, marginBottom: 5 }}>Human Always in the Loop</div>
                <p style={{ fontSize: 13, color: "#4C1D95", lineHeight: 1.75, margin: 0 }}>
                  The system is <strong>autonomous but not unsupervised</strong>. Every recovery plan requires explicit human approval before anything executes. If the system hits a constraint it can't resolve — budget exceeded, legally blocked — it stops immediately and escalates to your team rather than making a risky decision on its own.
                </p>
              </div>
            </div>

            {/* Suryavani role */}
            <div style={{
              background: C.yellowLight, border: `1px solid ${C.yellowBorder}`,
              borderLeft: `4px solid ${C.yellow}`,
              borderRadius: 10, padding: "20px 24px",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 22 }}>⚡</span>
                <div style={{ fontWeight: 800, fontSize: 14, color: C.yellow }}>How Suryavani Powers This</div>
              </div>
              <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.75, margin: "0 0 14px" }}>
                Suryavani — your existing document intelligence platform — handles all the heavy lifting around contracts and documentation. Instead of building a separate document AI, the logistics recovery system plugs directly into Suryavani.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10 }}>
                {[
                  { icon: "📄", label: "Reads your shipping contracts", desc: "Understands existing agreements without manual input" },
                  { icon: "🔍", label: "Extracts relevant clauses", desc: "Finds exactly what permits or blocks the route change" },
                  { icon: "✍️", label: "Drafts diversion documents", desc: "Generates legally-grounded paperwork automatically" },
                  { icon: "📑", label: "Exports submission-ready PDFs", desc: "Files ready for ports, carriers, and customs" },
                ].map((f, i) => (
                  <div key={i} style={{
                    background: "#fff", border: `1px solid ${C.yellowBorder}`,
                    borderRadius: 6, padding: "12px 14px",
                  }}>
                    <div style={{ fontSize: 20, marginBottom: 6 }}>{f.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 12, color: C.yellow, marginBottom: 3 }}>{f.label}</div>
                    <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.5 }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Safety controls */}
            <div style={{
              background: C.card, border: `1px solid ${C.border}`,
              borderRadius: 10, padding: "20px 24px",
            }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: C.text, marginBottom: 14 }}>Built-In Safeguards</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                {[
                  { icon: "🛑", label: "Hard Stop on Legal Issues", desc: "If a route change isn't permitted by contract, the system stops — it never proceeds without legal clearance.", color: C.red, bg: C.redLight, border: C.redBorder },
                  { icon: "💰", label: "Hard Stop on Budget Breach", desc: "If no carrier fits within your approved cost limit, the system escalates — it never overspends autonomously.", color: C.red, bg: C.redLight, border: C.redBorder },
                  { icon: "✅", label: "Human Approval Required", desc: "No execution without explicit operator approval. The system proposes — your team decides.", color: C.green, bg: C.greenLight, border: C.greenBorder },
                  { icon: "🗂️", label: "Full Audit Trail", desc: "Every decision, document, and action is logged. Full visibility for compliance and review.", color: C.accent, bg: C.accentLight, border: C.accentBorder },
                ].map((s, i) => (
                  <div key={i} style={{
                    background: s.bg, border: `1px solid ${s.border}`,
                    borderRadius: 8, padding: "14px 16px",
                  }}>
                    <div style={{ fontSize: 20, marginBottom: 6 }}>{s.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 13, color: s.color, marginBottom: 4 }}>{s.label}</div>
                    <div style={{ fontSize: 12, color: C.textMid, lineHeight: 1.6 }}>{s.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: 52, paddingTop: 20, borderTop: `1px solid ${C.border}`,
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10,
        }}>
          <span style={{ fontSize: 12, color: C.textLight }}>Autonomous Logistics Recovery System · Powered by CrewAI + Suryavani</span>
          <div style={{ display: "flex", gap: 12 }}>
            <Pill color={C.accent} bg={C.accentLight} border={C.accentBorder} size="sm">4 AI Agents</Pill>
            <Pill color={C.green} bg={C.greenLight} border={C.greenBorder} size="sm">7 Steps</Pill>
            <Pill color={C.yellow} bg={C.yellowLight} border={C.yellowBorder} size="sm">⚡ Suryavani Integrated</Pill>
          </div>
        </div>
      </div>
    </div>
  );
}