import { useState } from "react";

const C = {
  bg: "#F8FAFC",
  card: "#FFFFFF",
  border: "#E2E8F0",
  sentinel: "#DC4A00",
  freight: "#1D6FA4",
  customs: "#B45309",
  coordinator: "#047857",
  approval: "#6D28D9",
  suryavani: "#B45309",
  suryavaniBg: "#FFFBEB",
  suryavaniBorder: "#FCD34D",
  custom: "#1D6FA4",
  customBg: "#EFF6FF",
  customBorder: "#BFDBFE",
  stop: "#DC2626",
  stopBg: "#FEF2F2",
  memory: "#92400E",
  memoryBg: "#FFFBEB",
  text: "#0F172A",
  textMid: "#334155",
  textMuted: "#64748B",
  textLight: "#94A3B8",
};

const Tag = ({ children, color, bg, border }) => (
  <span style={{
    background: bg, border: `1px solid ${border}`,
    borderRadius: 4, padding: "3px 10px",
    fontSize: 11, fontWeight: 700, color,
    letterSpacing: "0.5px", whiteSpace: "nowrap",
  }}>{children}</span>
);

const SuryavaniTag = () => (
  <Tag color={C.suryavani} bg={C.suryavaniBg} border={C.suryavaniBorder}>⚡ SURYAVANI</Tag>
);
const CustomTag = () => (
  <Tag color={C.custom} bg={C.customBg} border={C.customBorder}>🔨 CUSTOM</Tag>
);

const agents = [
  {
    id: "sentinel",
    step: "01",
    name: "Sentinel Agent",
    subtitle: "Disruption Detection",
    accent: C.sentinel,
    type: "custom",
    icon: "🛰️",
    description: "Monitors external feeds and port authority sources. Detects the Hamburg labor strike and calculates a 72-hour delay — breaching the 48-hour medical safety window. Triggers the recovery workflow.",
    inputs: [
      { text: "News API feed", s: false },
      { text: "Port Authority APIs", s: false },
      { text: "Shipment route & ETA", s: false },
      { text: "Port website scraping", s: true },
    ],
    outputs: [
      "Disruption alert — Hamburg strike confirmed",
      "Delay estimate: 72 hours",
      "48-hour medical window breached",
      "Recovery workflow triggered",
    ],
    suryavaniFeatures: null,
    stop: null,
    memory: false,
    suryavaniNote: "Suryavani's web scraper (Crawl4AI) ingests Port Authority websites into a queryable collection. Sentinel queries: \"Is Hamburg port operational? Any strikes announced?\"",
  },
  {
    id: "freightA",
    step: "02",
    name: "Freight Negotiator",
    subtitle: "Phase A — Route Discovery",
    accent: C.freight,
    type: "custom",
    icon: "🗺️",
    description: "Queries pre-approved carrier APIs to identify viable alternative ports. Confirms Rotterdam as the diversion destination before any documentation begins. This step must happen before the Customs Agent.",
    inputs: [
      { text: "Disruption alert from Sentinel", s: false },
      { text: "Pre-approved alternative port list", s: false },
      { text: "Carrier Partner APIs", s: false },
    ],
    outputs: [
      "Confirmed alternative port: Rotterdam",
      "Shortlisted route options with ETAs",
    ],
    suryavaniFeatures: null,
    stop: null,
    memory: false,
    suryavaniNote: null,
  },
  {
    id: "customs",
    step: "03",
    name: "Customs Agent",
    subtitle: "Document Automation",
    accent: C.customs,
    type: "suryavani",
    icon: "📋",
    description: "Fully powered by Suryavani. Now that Rotterdam is confirmed, it queries shipping contracts for diversion permissions, extracts relevant legal clauses, and drafts the Change of Destination document.",
    inputs: [
      { text: "Confirmed destination: Rotterdam", s: false },
      { text: "Shipping contract", s: true },
      { text: "Bill of Lading", s: true },
      { text: "Customs & compliance documents", s: true },
    ],
    outputs: [
      "Change of Destination (COD) document drafted",
      "Legal validation — diversion permitted",
      "Force majeure & rerouting clauses extracted",
      "Customs submission file ready",
    ],
    suryavaniFeatures: [
      { icon: "📄", feature: "Document Ingestion", desc: "Ingests PDF contracts, Bill of Lading, and customs docs" },
      { icon: "🔍", feature: "Hybrid RAG Retrieval", desc: "BM25 + vector search extracts exact contract clauses" },
      { icon: "✍️", feature: "GPT-4.1 Document Generation", desc: "Drafts the Change of Destination document from retrieved context" },
      { icon: "📑", feature: "PDF Export", desc: "Exports the finalized COD as a downloadable PDF" },
    ],
    stop: "Diversion not legally permitted",
    memory: false,
    suryavaniNote: null,
  },
  {
    id: "freightB",
    step: "04",
    name: "Freight Negotiator",
    subtitle: "Phase B — Carrier Negotiation",
    accent: C.freight,
    type: "custom",
    icon: "🤝",
    description: "Legal clearance confirmed. Now negotiates with carriers for the Rotterdam → Hamburg truck segment. Uses short-term memory to compare bids and selects the best option within the $500 cost cap.",
    inputs: [
      { text: "Legal clearance from Customs Agent", s: false },
      { text: "Carrier Partner APIs", s: false },
      { text: "$500 hard cost cap", s: false },
    ],
    outputs: [
      "Selected carrier confirmed",
      "Negotiated price: $420 (within cap)",
      "Transport & delivery timeline confirmed",
    ],
    suryavaniFeatures: null,
    stop: "All carrier options exceed the $500 cost cap",
    memory: true,
    suryavaniNote: null,
  },
  {
    id: "coordinator",
    step: "05",
    name: "Recovery Coordinator",
    subtitle: "Human Interface Agent",
    accent: C.coordinator,
    type: "mixed",
    icon: "📊",
    description: "Aggregates all agent outputs into a single recovery plan. Calculates total cost impact, attaches the COD document, and generates a structured PDF report for human operator review.",
    inputs: [
      { text: "Disruption analysis from Sentinel", s: false },
      { text: "COD document from Customs Agent", s: false },
      { text: "Carrier confirmation from Negotiator", s: false },
      { text: "Cost data", s: false },
    ],
    outputs: [
      "Recovery Plan Summary",
      "Total extra cost: $420",
      "COD document attached",
      "PDF report generated for approval",
    ],
    suryavaniFeatures: [
      { icon: "📑", feature: "PDF Report Export", desc: "Generates the recovery plan as a professional PDF with sources and timestamps" },
      { icon: "🔗", feature: "Shareable Link", desc: "Creates a shareable URL of the recovery plan for the operator" },
    ],
    stop: null,
    memory: false,
    suryavaniNote: null,
  },
];

const Arrow = ({ accent }) => (
  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: 32 }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div style={{ width: 1, height: 20, background: `${accent}44` }} />
      <div style={{ width: 0, height: 0, borderLeft: "4px solid transparent", borderRight: "4px solid transparent", borderTop: `5px solid ${accent}66` }} />
    </div>
  </div>
);

function AgentCard({ agent, isOpen, onToggle }) {
  const isSuryavani = agent.type === "suryavani";
  const isMixed = agent.type === "mixed";

  return (
    <div
      onClick={onToggle}
      style={{
        background: C.card,
        border: `1px solid ${isOpen ? agent.accent + "55" : C.border}`,
        borderLeft: `4px solid ${agent.accent}`,
        borderRadius: 8,
        padding: "16px 20px",
        cursor: "pointer",
        transition: "all 0.2s",
        boxShadow: isOpen ? `0 4px 20px ${agent.accent}14` : "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
        <span style={{
          background: `${agent.accent}12`, border: `1px solid ${agent.accent}33`,
          borderRadius: 4, padding: "3px 10px",
          fontSize: 11, fontWeight: 800, color: agent.accent, letterSpacing: "1px",
          minWidth: 60, textAlign: "center",
        }}>STEP {agent.step}</span>

        <span style={{ fontSize: 20 }}>{agent.icon}</span>

        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800, fontSize: 15, color: C.text }}>{agent.name}</div>
          <div style={{ fontSize: 12, color: agent.accent, fontWeight: 600, marginTop: 1 }}>{agent.subtitle}</div>
        </div>

        <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap" }}>
          {isSuryavani && <SuryavaniTag />}
          {isMixed && <><SuryavaniTag /><CustomTag /></>}
          {agent.type === "custom" && <CustomTag />}
          {agent.memory && (
            <Tag color={C.memory} bg={C.memoryBg} border="#FCD34D">🧠 MEMORY</Tag>
          )}
          <span style={{ color: C.textLight, fontSize: 12, marginLeft: 4 }}>
            {isOpen ? "▲" : "▼"}
          </span>
        </div>
      </div>

      {/* Expanded */}
      {isOpen && (
        <div style={{ marginTop: 18, borderTop: `1px solid ${C.border}`, paddingTop: 18 }}>
          <p style={{ color: C.textMid, fontSize: 13, lineHeight: 1.75, margin: "0 0 18px" }}>
            {agent.description}
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 16 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, letterSpacing: "1px", marginBottom: 10, textTransform: "uppercase" }}>Inputs</div>
              {agent.inputs.map((inp, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 7 }}>
                  <span style={{ color: inp.s ? C.suryavani : C.textLight, fontSize: 11, marginTop: 1, flexShrink: 0 }}>
                    {inp.s ? "⚡" : "→"}
                  </span>
                  <span style={{ fontSize: 12, color: C.textMid, fontWeight: inp.s ? 600 : 400 }}>{inp.text}</span>
                </div>
              ))}
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, letterSpacing: "1px", marginBottom: 10, textTransform: "uppercase" }}>Outputs</div>
              {agent.outputs.map((out, i) => (
                <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 7 }}>
                  <span style={{ color: agent.accent, fontSize: 11, marginTop: 1, flexShrink: 0 }}>✓</span>
                  <span style={{ fontSize: 12, color: C.textMid }}>{out}</span>
                </div>
              ))}
            </div>
          </div>

          {agent.suryavaniFeatures && (
            <div style={{
              background: C.suryavaniBg, border: `1px solid ${C.suryavaniBorder}`,
              borderLeft: `3px solid ${C.suryavani}`,
              borderRadius: 6, padding: "14px 16px", marginBottom: 14,
            }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: C.suryavani, letterSpacing: "1px", marginBottom: 12, textTransform: "uppercase" }}>
                ⚡ Suryavani Features Used
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
                {agent.suryavaniFeatures.map((f, i) => (
                  <div key={i} style={{
                    background: "#FFFFFF", border: `1px solid ${C.suryavaniBorder}`,
                    borderRadius: 5, padding: "10px 12px",
                  }}>
                    <div style={{ fontSize: 16, marginBottom: 5 }}>{f.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 12, color: C.suryavani, marginBottom: 3 }}>{f.feature}</div>
                    <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.5 }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {agent.suryavaniNote && (
            <div style={{
              background: C.suryavaniBg, border: `1px solid ${C.suryavaniBorder}`,
              borderLeft: `3px solid ${C.suryavani}`,
              borderRadius: 6, padding: "12px 14px", marginBottom: 14,
            }}>
              <div style={{ fontSize: 11, fontWeight: 800, color: C.suryavani, marginBottom: 5 }}>⚡ Suryavani Feature Used — Web Scraping (Crawl4AI)</div>
              <div style={{ fontSize: 12, color: C.textMid, lineHeight: 1.6 }}>{agent.suryavaniNote}</div>
            </div>
          )}

          {agent.memory && (
            <div style={{
              background: C.memoryBg, border: `1px solid ${C.suryavaniBorder}`,
              borderRadius: 6, padding: "12px 14px", marginBottom: 14,
              display: "flex", alignItems: "flex-start", gap: 10,
            }}>
              <span style={{ fontSize: 18 }}>🧠</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 12, color: C.memory, marginBottom: 4 }}>Short-Term Memory Active</div>
                <div style={{ fontSize: 12, color: C.textMid, lineHeight: 1.6 }}>
                  Retains carrier bid history for the session.&nbsp;
                  <strong>Carrier A:</strong> $450 &nbsp;·&nbsp;
                  <strong>Carrier B:</strong> $420 &nbsp;·&nbsp;
                  <span style={{ color: C.stop, fontWeight: 600 }}>Carrier C: $510 — rejected (over cap)</span>
                </div>
              </div>
            </div>
          )}

          {agent.stop && (
            <div style={{
              background: C.stopBg, border: `1px solid #FECACA`,
              borderLeft: `3px solid ${C.stop}`,
              borderRadius: 6, padding: "12px 14px",
              display: "flex", alignItems: "flex-start", gap: 10,
            }}>
              <span style={{ fontSize: 16 }}>🛑</span>
              <div>
                <div style={{ fontWeight: 700, fontSize: 11, color: C.stop, letterSpacing: "0.5px", marginBottom: 3, textTransform: "uppercase" }}>Hard Stop Condition</div>
                <div style={{ fontSize: 12, color: "#991B1B" }}>{agent.stop} → Workflow halts, escalated to human operator</div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [open, setOpen] = useState(null);
  const [approval, setApproval] = useState(null);
  const [tab, setTab] = useState("flow");

  const toggle = (id) => setOpen(open === id ? null : id);

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: "'Segoe UI', system-ui, sans-serif", padding: "36px 20px 80px", color: C.text }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>

        {/* HEADER */}
        <div style={{ marginBottom: 32 }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 14, flexWrap: "wrap" }}>
            <Tag color="#DC4A00" bg="#FFF7ED" border="#FED7AA">CrewAI · Multi-Agent System</Tag>
            <Tag color={C.suryavani} bg={C.suryavaniBg} border={C.suryavaniBorder}>⚡ Suryavani Integrated</Tag>
          </div>
          <h1 style={{ fontSize: "clamp(22px,5vw,38px)", fontWeight: 900, margin: "0 0 8px", lineHeight: 1.15, color: C.text }}>
            Autonomous Logistics<br />
            <span style={{ color: C.sentinel }}>Recovery System</span>
          </h1>
          <p style={{ color: C.textMuted, fontSize: 13, margin: 0, lineHeight: 1.8 }}>
            🇮🇳 Chennai Port &nbsp;→&nbsp; 🚢 Indian Ocean &nbsp;→&nbsp;
            ⚠️ <span style={{ color: C.sentinel, fontWeight: 700 }}>Hamburg Strike</span> &nbsp;→&nbsp;
            🔀 <span style={{ color: C.freight, fontWeight: 700 }}>Rotterdam Divert</span> &nbsp;→&nbsp;
            🇩🇪 Hamburg Final
          </p>
        </div>

        {/* LEGEND */}
        <div style={{
          background: C.card, border: `1px solid ${C.border}`, borderRadius: 8,
          padding: "12px 18px", marginBottom: 28,
          display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap",
        }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: C.textMuted, marginRight: 4 }}>LEGEND</span>
          <Tag color={C.suryavani} bg={C.suryavaniBg} border={C.suryavaniBorder}>⚡ Suryavani Feature</Tag>
          <Tag color={C.custom} bg={C.customBg} border={C.customBorder}>🔨 Custom Built</Tag>
          <Tag color={C.stop} bg={C.stopBg} border="#FECACA">🛑 Hard Stop</Tag>
          <Tag color={C.memory} bg={C.memoryBg} border="#FCD34D">🧠 Memory Layer</Tag>
        </div>

        {/* TABS */}
        <div style={{ display: "flex", gap: 0, marginBottom: 24, borderBottom: `2px solid ${C.border}` }}>
          {[
            { id: "flow", label: "Agent Flow" },
            { id: "suryavani", label: "Suryavani Usage" },
            { id: "infra", label: "Infrastructure" },
          ].map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: "transparent", border: "none",
              borderBottom: tab === t.id ? `2px solid ${C.suryavani}` : "2px solid transparent",
              marginBottom: -2,
              padding: "10px 20px",
              fontSize: 13, fontWeight: tab === t.id ? 700 : 500,
              color: tab === t.id ? C.suryavani : C.textMuted,
              cursor: "pointer",
            }}>{t.label}</button>
          ))}
        </div>

        {/* TAB: AGENT FLOW */}
        {tab === "flow" && (
          <div>
            {agents.map((agent, idx) => (
              <div key={agent.id}>
                <AgentCard agent={agent} isOpen={open === agent.id} onToggle={() => toggle(agent.id)} />
                {idx < agents.length - 1 && <Arrow accent={agents[idx + 1].accent} />}
              </div>
            ))}

            <Arrow accent={C.approval} />

            {/* STEP 06 */}
            <div style={{
              background: C.card,
              border: `1px solid ${approval === "approved" ? C.coordinator + "55" : approval === "rejected" ? C.stop + "44" : C.border}`,
              borderLeft: `4px solid ${C.approval}`,
              borderRadius: 8, padding: "20px 24px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, flexWrap: "wrap" }}>
                <span style={{
                  background: `${C.approval}12`, border: `1px solid ${C.approval}33`,
                  borderRadius: 4, padding: "3px 10px",
                  fontSize: 11, fontWeight: 800, color: C.approval, letterSpacing: "1px",
                }}>STEP 06</span>
                <span style={{ fontSize: 20 }}>👤</span>
                <div>
                  <div style={{ fontWeight: 800, fontSize: 15, color: C.text }}>Human Approval Gate</div>
                  <div style={{ fontSize: 12, color: C.approval, fontWeight: 600, marginTop: 1 }}>Operator Review & Authorization</div>
                </div>
              </div>

              <div style={{
                background: "#F8FAFC", border: `1px solid ${C.border}`,
                borderRadius: 6, padding: "14px 18px", marginBottom: 18,
                fontSize: 13, lineHeight: 2.0,
              }}>
                <div><span style={{ fontWeight: 700, color: C.text, minWidth: 130, display: "inline-block" }}>Destination</span><span style={{ color: C.textMid }}>Rotterdam (diverted from Hamburg)</span></div>
                <div><span style={{ fontWeight: 700, color: C.text, minWidth: 130, display: "inline-block" }}>Transport</span><span style={{ color: C.textMid }}>Truck · Rotterdam → Hamburg</span></div>
                <div><span style={{ fontWeight: 700, color: C.text, minWidth: 130, display: "inline-block" }}>Extra Cost</span><span style={{ color: C.coordinator, fontWeight: 700 }}>$420 — within $500 cap ✓</span></div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 700, color: C.text, minWidth: 130 }}>Documents</span>
                  <span style={{ color: C.textMid }}>COD prepared & validated</span>
                  <Tag color={C.suryavani} bg={C.suryavaniBg} border={C.suryavaniBorder}>⚡ Suryavani PDF</Tag>
                </div>
                <div><span style={{ fontWeight: 700, color: C.text, minWidth: 130, display: "inline-block" }}>Legal Check</span><span style={{ color: C.coordinator, fontWeight: 700 }}>Diversion permitted ✓</span></div>
              </div>

              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setApproval("approved")} style={{
                  background: approval === "approved" ? C.coordinator : "#F0FDF4",
                  border: `1.5px solid ${C.coordinator}`,
                  color: approval === "approved" ? "#fff" : C.coordinator,
                  borderRadius: 6, padding: "10px 28px",
                  cursor: "pointer", fontSize: 13, fontWeight: 700, transition: "all 0.2s",
                }}>✓ Approve & Execute</button>
                <button onClick={() => setApproval("rejected")} style={{
                  background: approval === "rejected" ? C.stop : C.stopBg,
                  border: `1.5px solid ${C.stop}`,
                  color: approval === "rejected" ? "#fff" : C.stop,
                  borderRadius: 6, padding: "10px 28px",
                  cursor: "pointer", fontSize: 13, fontWeight: 700, transition: "all 0.2s",
                }}>✕ Reject</button>
              </div>

              {approval === "rejected" && (
                <div style={{
                  marginTop: 14, background: "#FFFBEB", border: "1px solid #FCD34D",
                  borderRadius: 6, padding: "10px 14px", fontSize: 12, color: "#92400E",
                }}>
                  ↩ <strong>Loop back to Step 04</strong> — Freight Negotiator Phase B searches for alternative carrier options
                </div>
              )}
            </div>

            {/* STEP 07 */}
            {approval === "approved" && (
              <>
                <Arrow accent={C.coordinator} />
                <div style={{
                  background: "#F0FDF4", border: `1px solid #BBF7D0`,
                  borderLeft: `4px solid ${C.coordinator}`,
                  borderRadius: 8, padding: "20px 24px",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <span style={{
                      background: `${C.coordinator}12`, border: `1px solid ${C.coordinator}33`,
                      borderRadius: 4, padding: "3px 10px",
                      fontSize: 11, fontWeight: 800, color: C.coordinator, letterSpacing: "1px",
                    }}>STEP 07</span>
                    <span style={{ fontSize: 20 }}>🚀</span>
                    <div>
                      <div style={{ fontWeight: 800, fontSize: 15, color: C.text }}>Execution & Notification</div>
                      <div style={{ fontSize: 12, color: C.coordinator, fontWeight: 600, marginTop: 1 }}>Automated post-approval actions</div>
                    </div>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
                    {[
                      { icon: "📡", text: "Diversion instruction sent to carrier" },
                      { icon: "🏛️", text: "Rotterdam customs authority notified" },
                      { icon: "📍", text: "Live shipment tracking updated" },
                      { icon: "📑", text: "COD document submitted", s: true },
                      { icon: "🔔", text: "All stakeholders notified" },
                      { icon: "🗂️", text: "Full recovery audit trail logged" },
                    ].map((item, i) => (
                      <div key={i} style={{
                        background: "#fff", border: "1px solid #BBF7D0",
                        borderRadius: 6, padding: "10px 14px",
                        display: "flex", alignItems: "center", gap: 10,
                      }}>
                        <span style={{ fontSize: 18 }}>{item.icon}</span>
                        <span style={{ fontSize: 12, color: C.textMid, fontWeight: 500 }}>
                          {item.text} {item.s && <Tag color={C.suryavani} bg={C.suryavaniBg} border={C.suryavaniBorder}>⚡ Suryavani</Tag>}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* TAB: SURYAVANI USAGE */}
        {tab === "suryavani" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{
              background: C.suryavaniBg, border: `1px solid ${C.suryavaniBorder}`,
              borderRadius: 8, padding: "18px 22px",
            }}>
              <div style={{ fontWeight: 800, fontSize: 14, color: C.suryavani, marginBottom: 8 }}>⚡ Why Suryavani?</div>
              <p style={{ fontSize: 13, color: C.textMid, lineHeight: 1.75, margin: 0 }}>
                Suryavani is your <strong>in-house RAG system</strong> — GPT-4.1, pgvector, BM25 hybrid retrieval, Crawl4AI web scraping, and PDF export. It handles all <strong>document intelligence, clause extraction, contract querying, and report generation</strong>. No third-party document AI needed. The Customs Agent is essentially a CrewAI wrapper around Suryavani's existing capabilities.
              </p>
            </div>

            {[
              {
                step: "Step 01", agent: "Sentinel Agent", icon: "🛰️",
                headline: "Web Scraping via Crawl4AI",
                extent: "Partial",
                features: [
                  { icon: "🌐", name: "Crawl4AI Web Scraper", desc: "Scrapes Port Authority websites and maritime news into a queryable collection" },
                  { icon: "🔍", name: "RAG Query", desc: "Queries: \"Is Hamburg port operational? Any strikes announced?\"" },
                ],
                collections: ["port-feeds", "maritime-news"],
                note: "Suryavani handles data ingestion only. Real-time polling trigger and 48hr rule are custom-built.",
              },
              {
                step: "Step 03", agent: "Customs Agent", icon: "📋",
                headline: "Full Document Intelligence",
                extent: "Full",
                features: [
                  { icon: "📄", name: "Document Ingestion", desc: "Ingests PDF contracts, Bill of Lading, and compliance docs (40+ formats)" },
                  { icon: "🔍", name: "Hybrid Retrieval (BM25 + Vector)", desc: "Extracts exact legal clauses — force majeure, rerouting, liability terms" },
                  { icon: "✍️", name: "GPT-4.1 Document Generation", desc: "Drafts the Change of Destination document from retrieved contract context" },
                  { icon: "📑", name: "PDF Export", desc: "Exports the finalized COD as a timestamped PDF for submission" },
                  { icon: "📊", name: "Source Attribution", desc: "Every extracted clause cited with document name, page, and chunk reference" },
                ],
                collections: ["shipping-contracts", "bill-of-lading", "customs-docs"],
                note: "Primary Suryavani integration — the Customs Agent is almost entirely Suryavani-powered.",
              },
              {
                step: "Step 05", agent: "Recovery Coordinator", icon: "📊",
                headline: "Report Generation & Sharing",
                extent: "Partial",
                features: [
                  { icon: "📑", name: "PDF Report Export", desc: "Generates recovery plan PDF with cost breakdown and document attachments" },
                  { icon: "🔗", name: "Shareable Link", desc: "Creates a unique URL for the operator to review and share the recovery plan" },
                ],
                collections: ["recovery-reports"],
                note: "Coordinator uses Suryavani only for output generation. Aggregation logic is custom CrewAI.",
              },
            ].map(item => (
              <div key={item.agent} style={{
                background: C.card, border: `1px solid ${C.border}`,
                borderLeft: `4px solid ${C.suryavani}`,
                borderRadius: 8, padding: "18px 22px",
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16, flexWrap: "wrap" }}>
                  <span style={{ fontSize: 20 }}>{item.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 800, fontSize: 14, color: C.text }}>{item.step} · {item.agent}</div>
                    <div style={{ fontSize: 12, color: C.suryavani, fontWeight: 600, marginTop: 1 }}>⚡ {item.headline}</div>
                  </div>
                  <Tag
                    color={item.extent === "Full" ? C.suryavani : C.custom}
                    bg={item.extent === "Full" ? C.suryavaniBg : C.customBg}
                    border={item.extent === "Full" ? C.suryavaniBorder : C.customBorder}
                  >{item.extent === "Full" ? "⚡ Fully Suryavani" : "⚡ Partially Suryavani"}</Tag>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 10, marginBottom: 14 }}>
                  {item.features.map((f, i) => (
                    <div key={i} style={{
                      background: C.suryavaniBg, border: `1px solid ${C.suryavaniBorder}`,
                      borderRadius: 6, padding: "10px 12px",
                    }}>
                      <div style={{ fontSize: 16, marginBottom: 5 }}>{f.icon}</div>
                      <div style={{ fontWeight: 700, fontSize: 12, color: C.suryavani, marginBottom: 3 }}>{f.name}</div>
                      <div style={{ fontSize: 11, color: C.textMuted, lineHeight: 1.5 }}>{f.desc}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 12 }}>
                  <span style={{ fontSize: 11, fontWeight: 600, color: C.textMuted }}>Collections:</span>
                  {item.collections.map(c => (
                    <Tag key={c} color={C.suryavani} bg={C.suryavaniBg} border={C.suryavaniBorder}>📁 {c}</Tag>
                  ))}
                </div>

                <div style={{
                  background: "#F8FAFC", border: `1px solid ${C.border}`,
                  borderRadius: 5, padding: "8px 12px", fontSize: 12, color: C.textMuted, fontStyle: "italic",
                }}>ℹ️ {item.note}</div>
              </div>
            ))}

            {/* Custom built */}
            <div style={{
              background: C.customBg, border: `1px solid ${C.customBorder}`,
              borderLeft: `4px solid ${C.custom}`,
              borderRadius: 8, padding: "16px 20px",
            }}>
              <div style={{ fontWeight: 800, fontSize: 13, color: C.custom, marginBottom: 12 }}>🔨 Custom Built — Not Using Suryavani</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 10 }}>
                {[
                  { label: "News API polling", reason: "External live feed" },
                  { label: "Port real-time alerts", reason: "WebSocket / REST live data" },
                  { label: "Carrier negotiation APIs", reason: "Bid request/response logic" },
                  { label: "48-hour rule engine", reason: "Business rule, not RAG" },
                  { label: "Cost comparison logic", reason: "Algorithmic decision" },
                  { label: "Human approval UI", reason: "Frontend component" },
                  { label: "Safety rate limits", reason: "CrewAI agent config" },
                  { label: "Execution & notifications", reason: "API dispatch layer" },
                ].map(item => (
                  <div key={item.label} style={{
                    background: "#fff", border: `1px solid ${C.customBorder}`,
                    borderRadius: 5, padding: "8px 12px",
                  }}>
                    <div style={{ fontWeight: 600, fontSize: 12, color: C.text, marginBottom: 3 }}>🔨 {item.label}</div>
                    <div style={{ fontSize: 11, color: C.textMuted }}>{item.reason}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB: INFRASTRUCTURE */}
        {tab === "infra" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
              {[
                {
                  title: "CrewAI Orchestration", accent: C.sentinel,
                  items: ["Sequential Flow — 7 steps", "4 agents + human approval gate", "Short-term memory on Negotiator", "max_rpm = 20 (Sentinel & Negotiator)"],
                },
                {
                  title: "Suryavani RAG Layer", accent: C.suryavani,
                  items: ["Python + SQLAlchemy + PostgreSQL", "pgvector — 3072-dim embeddings", "BM25 + Vector hybrid retrieval", "FlashRank reranking", "Crawl4AI web scraping", "GPT-4.1 for generation", "Reportlab PDF export"],
                },
                {
                  title: "External APIs", accent: C.freight,
                  items: ["News API — disruption feeds", "Port Authority REST APIs", "Carrier Partner APIs", "Shipment tracking API", "Notification service"],
                },
                {
                  title: "Safety Controls", accent: "#92400E",
                  items: ["max_rpm = 20 — Sentinel Agent", "max_rpm = 20 — Freight Negotiator", "$500 hard cost cap enforced", "Legal diversion validation (hard stop)", "Human approval gate — Step 06", "Full audit trail logging"],
                },
              ].map(s => (
                <div key={s.title} style={{
                  background: C.card, border: `1px solid ${C.border}`,
                  borderLeft: `4px solid ${s.accent}`,
                  borderRadius: 8, padding: "16px 18px",
                }}>
                  <div style={{ fontWeight: 800, fontSize: 13, color: s.accent, marginBottom: 12 }}>{s.title}</div>
                  {s.items.map(item => (
                    <div key={item} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "flex-start" }}>
                      <span style={{ color: s.accent, fontSize: 10, marginTop: 3, flexShrink: 0 }}>▸</span>
                      <span style={{ fontSize: 12, color: C.textMid, lineHeight: 1.5 }}>{item}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            {/* Data flow */}
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: "18px 20px" }}>
              <div style={{ fontWeight: 800, fontSize: 13, color: C.textMuted, marginBottom: 16 }}>End-to-End Data Flow</div>
              <div style={{ overflowX: "auto" }}>
                <div style={{ display: "flex", alignItems: "center", minWidth: 640, gap: 0 }}>
                  {[
                    { label: "News API\nPort Feed", color: C.sentinel, icon: "📡" },
                    { label: "Sentinel\nAgent", color: C.sentinel, icon: "🛰️" },
                    { label: "Freight A\nRoute", color: C.freight, icon: "🗺️" },
                    { label: "Suryavani\nRAG", color: C.suryavani, icon: "⚡" },
                    { label: "Customs\nAgent", color: C.customs, icon: "📋" },
                    { label: "Carrier\nAPIs", color: C.freight, icon: "🤝" },
                    { label: "Coordinator\n+ PDF", color: C.coordinator, icon: "📊" },
                    { label: "Human\nApproval", color: C.approval, icon: "👤" },
                    { label: "Execute\n& Notify", color: C.coordinator, icon: "🚀" },
                  ].map((node, i, arr) => (
                    <div key={node.label} style={{ display: "flex", alignItems: "center" }}>
                      <div style={{
                        background: `${node.color}10`, border: `1.5px solid ${node.color}44`,
                        borderRadius: 6, padding: "10px 12px", textAlign: "center", minWidth: 60,
                      }}>
                        <div style={{ fontSize: 18 }}>{node.icon}</div>
                        <div style={{ fontSize: 9, fontWeight: 700, color: node.color, marginTop: 5, whiteSpace: "pre-line", lineHeight: 1.4 }}>
                          {node.label}
                        </div>
                      </div>
                      {i < arr.length - 1 && (
                        <div style={{ color: C.textLight, fontSize: 14, padding: "0 3px", flexShrink: 0 }}>→</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Collections */}
            <div style={{ background: C.card, border: `1px solid ${C.border}`, borderRadius: 8, padding: "18px 20px" }}>
              <div style={{ fontWeight: 800, fontSize: 13, color: C.suryavani, marginBottom: 14 }}>⚡ Suryavani Collections</div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 10 }}>
                {[
                  { name: "shipping-contracts", docs: ["Main contract PDF", "Amendment docs", "Incoterms clauses"], agent: "Customs Agent" },
                  { name: "bill-of-lading", docs: ["BOL document", "Cargo manifest", "Port clearance"], agent: "Customs Agent" },
                  { name: "customs-docs", docs: ["Import permits", "Medical clearance", "Compliance certs"], agent: "Customs Agent" },
                  { name: "port-feeds", docs: ["Port authority pages", "Strike notices", "Status updates"], agent: "Sentinel Agent" },
                  { name: "recovery-reports", docs: ["COD documents", "Recovery PDFs", "Audit logs"], agent: "Coordinator" },
                ].map(col => (
                  <div key={col.name} style={{
                    background: C.suryavaniBg, border: `1px solid ${C.suryavaniBorder}`,
                    borderRadius: 6, padding: "12px 14px",
                  }}>
                    <div style={{ fontWeight: 700, fontSize: 11, color: C.suryavani, marginBottom: 8 }}>📁 {col.name}</div>
                    {col.docs.map(d => (
                      <div key={d} style={{ fontSize: 11, color: C.textMuted, marginBottom: 4 }}>· {d}</div>
                    ))}
                    <div style={{
                      marginTop: 8, fontSize: 10, fontWeight: 700, color: "#92400E",
                      background: "#FEF3C7", borderRadius: 3, padding: "2px 7px", display: "inline-block",
                    }}>→ {col.agent}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div style={{
          marginTop: 48, paddingTop: 20, borderTop: `1px solid ${C.border}`,
          display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 10,
        }}>
          <span style={{ fontSize: 11, color: C.textLight }}>CrewAI Autonomous Logistics Recovery · Suryavani Integrated</span>
          <div style={{ display: "flex", gap: 16 }}>
            <span style={{ fontSize: 11, color: C.textLight }}>4 Agents · 7 Steps</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: C.suryavani }}>⚡ 3 Suryavani Touchpoints</span>
          </div>
        </div>
      </div>
    </div>
  );
}