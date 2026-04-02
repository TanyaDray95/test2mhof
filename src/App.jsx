import { useState, useEffect, useRef } from "react";
import AnimatedFamilyTree from "./components/AnimatedFamilyTree";
import { FAMILIES, TREE_MEMBERS } from "./data/families";
import { familyDataRegistry } from "./data/familyTree";
import AddEntryModal from "./components/AddEntryModal";
import PDFDownload from "./components/PDFDownload";
import { familyMembersService, familiesService } from "./services/supabaseService";





const TREE_DATA = {
  name: "Muhororira",
  role: "Patriarch",
  children: [
    {
      name: "Munyeniwa Chivoyo Maveneka",
      role: "Founder · Sarirambi",
      chidau: "Shava Sarirambi",
      children: [
        { name: "Gomba", role: "1st Son · via Maivepi", leaf: true, family: "gomba" },
        { name: "Musvuvugwa Takawira", role: "2nd Son · via Kweku", leaf: true, family: "takawira" },
        { name: "Chikanda Nhariwa", role: "3rd Son · via VaZvihai", leaf: true, family: "nhariwa" },
        { name: "Kuitika Chivandire", role: "4th Son · via VaZvihai", leaf: true, family: "chivandire" },
        { name: "Joseph Horeka", role: "5th Son · via VaZvihai", leaf: true, family: "horeka" },
      ],
    },
    {
      name: "Musingadzibwi",
      role: "Brother to Chivoyo",
      children: [
        { name: "Mandizvidza", role: "Son", leaf: true, family: null },
      ],
    },
  ],
};

// ─── SVG Eland Illustration ───────────────────────────────────────────────
function ElandSVG({ size = 420 }) {
  return (
    <svg width={size} height={size * 0.85} viewBox="0 0 420 360" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Body */}
      <ellipse cx="200" cy="220" rx="110" ry="72" fill="#C4955A" />
      {/* Neck */}
      <path d="M155 175 Q145 145 160 120 Q170 100 180 115 Q172 140 175 165 Z" fill="#C4955A" />
      {/* Head */}
      <ellipse cx="172" cy="108" rx="28" ry="22" fill="#B8864A" transform="rotate(-15 172 108)" />
      {/* Snout */}
      <path d="M150 112 Q138 116 135 122 Q138 128 148 125 Z" fill="#A57840" />
      {/* Eye */}
      <circle cx="162" cy="102" r="4" fill="#2C1810" />
      <circle cx="161" cy="101" r="1.5" fill="#fff" />
      {/* Ear */}
      <path d="M190 98 Q200 88 198 78 Q192 82 186 92 Z" fill="#C4955A" stroke="#A57840" strokeWidth="0.5" />
      {/* Horns */}
      <path d="M175 88 Q178 60 185 35 Q187 28 190 30 Q192 38 188 62 Q184 78 180 90 Z" fill="#6B4226" />
      <path d="M183 85 Q190 58 200 35 Q203 28 206 32 Q206 40 200 64 Q194 80 187 88 Z" fill="#6B4226" />
      {/* Horn spiral detail */}
      <path d="M177 82 Q183 68 186 50" stroke="#4A2C15" strokeWidth="1.5" fill="none" strokeDasharray="3,2" />
      <path d="M185 82 Q193 66 198 50" stroke="#4A2C15" strokeWidth="1.5" fill="none" strokeDasharray="3,2" />
      {/* Dewlap */}
      <path d="M158 128 Q150 148 155 165 Q165 160 168 145 Q165 135 162 128 Z" fill="#B8864A" />
      {/* Front legs */}
      <rect x="148" y="278" width="18" height="55" rx="6" fill="#A57840" />
      <rect x="175" y="278" width="18" height="55" rx="6" fill="#A57840" />
      {/* Hooves front */}
      <rect x="146" y="325" width="22" height="12" rx="4" fill="#3D2B1A" />
      <rect x="173" y="325" width="22" height="12" rx="4" fill="#3D2B1A" />
      {/* Back legs */}
      <rect x="218" y="278" width="18" height="55" rx="6" fill="#A57840" />
      <rect x="248" y="278" width="18" height="55" rx="6" fill="#A57840" />
      {/* Hooves back */}
      <rect x="216" y="325" width="22" height="12" rx="4" fill="#3D2B1A" />
      <rect x="246" y="325" width="22" height="12" rx="4" fill="#3D2B1A" />
      {/* Tail */}
      <path d="M305 215 Q325 220 330 235 Q325 240 318 232 Q312 222 305 218 Z" fill="#8B6440" />
      <path d="M325 235 Q332 245 330 252 Q325 248 322 240 Z" fill="#3D2B1A" />
      {/* Markings - white stripe on back */}
      <path d="M165 178 Q200 170 245 172 Q265 174 280 180 Q265 186 245 184 Q200 182 165 186 Z" fill="#D4AA70" opacity="0.4" />
      {/* Shoulder bump */}
      <ellipse cx="185" cy="180" rx="25" ry="18" fill="#BF9060" opacity="0.6" />
      {/* Subtle body shading */}
      <ellipse cx="240" cy="235" rx="70" ry="45" fill="#A57840" opacity="0.25" />
      {/* Ground shadow */}
      <ellipse cx="200" cy="342" rx="120" ry="12" fill="#2C1810" opacity="0.12" />
      {/* Grass tufts */}
      <path d="M80 340 Q83 325 86 340" stroke="#5C7A3E" strokeWidth="2.5" fill="none" />
      <path d="M90 338 Q94 320 98 338" stroke="#4A6741" strokeWidth="2.5" fill="none" />
      <path d="M310 338 Q314 322 318 338" stroke="#5C7A3E" strokeWidth="2.5" fill="none" />
      <path d="M325 340 Q328 328 332 340" stroke="#4A6741" strokeWidth="2.5" fill="none" />
      <path d="M100 342 Q103 330 106 342" stroke="#6B8B4A" strokeWidth="2" fill="none" />
      <path d="M295 342 Q298 332 302 342" stroke="#6B8B4A" strokeWidth="2" fill="none" />
    </svg>
  );
}

// ─── Decorative African Pattern Border ───────────────────────────────────
function AfricanBorder() {
  return (
    <div style={{ display: "flex", gap: 0, width: "100%", overflow: "hidden" }}>
      {Array.from({ length: 40 }).map((_, i) => (
        <div key={i} style={{
          flex: 1, height: 8,
          background: i % 3 === 0 ? "#C9882E" : i % 3 === 1 ? "#8B3A2A" : "#2C1810"
        }} />
      ))}
    </div>
  );
}



// ─── Family Tree View ─────────────────────────────────────────────────────
function FamilyTreeView({ family, user, onLogout }) {
  const [selected, setSelected] = useState(null);

  // Use real members if available for this family, otherwise fall back to sample
  const [localMembers, setLocalMembers] = useState(TREE_MEMBERS[family.id] || [
    { name: "Munyeniwa Chivoyo Maveneka", gen: "1st", dob: "c.1840", role: "Patriarch", children: 5, spouses: 3 },
    { name: family.ancestor, gen: "2nd", dob: "c.1870", role: "Son of Chivoyo", children: 8, spouses: 2 },
    { name: "Sample Member I", gen: "3rd", dob: "c.1900", role: "Grandson", children: 4, spouses: 1 },
    { name: "Sample Member II", gen: "3rd", dob: "c.1905", role: "Grandson", children: 6, spouses: 2 },
    { name: "Sample Member III", gen: "4th", dob: "c.1930", role: "Great-Grandson", children: 3, spouses: 1 },
    { name: "Sample Member IV", gen: "4th", dob: "c.1935", role: "Great-Granddaughter", children: 5, spouses: 1 },
    { name: user, gen: "5th+", dob: "Living", role: "Current Generation", children: null, spouses: null },
  ]);
  const [editingMember, setEditingMember] = useState(null);
  const [lineageMember, setLineageMember] = useState(null);
  const [isAddingMember, setIsAddingMember] = useState(false);

  const handleSaveMember = (updatedMember) => {
    const updated = localMembers.map(m => m.name === editingMember.name ? updatedMember : m);
    setLocalMembers(updated);
    if (selected && selected.name === editingMember.name) {
      setSelected(updatedMember);
    }
    setEditingMember(null);
  };

  const handleAddMember = (newMember) => {
    setLocalMembers([...localMembers, newMember]);
    setIsAddingMember(false);
    setSelected(newMember);
  };


  return (
    <div style={{ minHeight: "100vh", background: "#F5EDD8", fontFamily: "'Crimson Text', Georgia, serif" }}>
      {editingMember && (
        <EditMemberModal 
          member={editingMember} 
          family={family} 
          onClose={() => setEditingMember(null)} 
          onSave={handleSaveMember} 
        />
      )}
      {lineageMember && (
        <LineageModal 
          member={lineageMember} 
          family={family} 
          members={localMembers}
          onClose={() => setLineageMember(null)} 
        />
      )}
      {isAddingMember && (
        <EditMemberModal 
          member={{ name: "New Member", gen: "—", dob: "—", role: "Family Member", children: 0, spouses: 0 }} 
          family={family} 
          onClose={() => setIsAddingMember(false)} 
          onSave={handleAddMember} 
          isNew={true}
        />
      )}
      {/* Header */}
      <div className="responsive-header" style={{ background: family.color, padding: "20px 40px" }}>
        <div>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 12, letterSpacing: 3, textTransform: "uppercase" }}>Maveneka Sarirambi · Shava</div>
          <div style={{ color: "#F9F0E1", fontSize: 24, fontFamily: "'Playfair Display', 'Times New Roman', serif", fontWeight: 700 }}>{family.name} Family Tree</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ color: "#F9F0E1", fontSize: 14 }}>Welcome, <strong>{user}</strong></div>
          <button onClick={onLogout} style={{ background: "rgba(255,255,255,0.15)", color: "#F9F0E1", border: "1px solid rgba(255,255,255,0.3)", padding: "8px 18px", borderRadius: 3, cursor: "pointer", fontSize: 13, letterSpacing: 1 }}>Sign Out</button>
        </div>
      </div>
      <AfricanBorder />

      <div className="responsive-padding" style={{ maxWidth: 1100, margin: "0 auto" }}>
        {/* Stats */}
        <div className="responsive-stats-grid">
          {[
            { label: "Registered Members", value: family.members },
            { label: "Generations Documented", value: "6+" },
            { label: "Last Updated", value: "Mar 2026" }
          ].map((s, i) => (
            <div key={i} style={{ background: "#fff", border: `1px solid #DDD0B8`, borderTop: `3px solid ${family.color}`, padding: "20px 24px", borderRadius: 3 }}>
              <div style={{ fontSize: 36, fontWeight: 700, color: family.color, fontFamily: "'Playfair Display', serif" }}>{s.value}</div>
              <div style={{ fontSize: 13, color: "#7A6050", letterSpacing: 1, textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Tree */}
        <div className="responsive-main-grid">
          <div>
            <div style={{ fontSize: 13, letterSpacing: 3, color: family.color, textTransform: "uppercase", marginBottom: 16 }}>Family Members</div>
            {localMembers.map((m, i) => (
              <div key={i} onClick={() => setSelected(m)} style={{
                padding: "14px 18px", background: selected?.name === m.name ? family.color : "#fff",
                color: selected?.name === m.name ? "#F9F0E1" : "#2C1810",
                border: `1px solid ${selected?.name === m.name ? family.color : "#DDD0B8"}`,
                borderLeft: `4px solid ${family.color}`,
                borderRadius: 3, marginBottom: 8, cursor: "pointer",
                transition: "all 0.2s"
              }}>
                <div style={{ fontSize: 16, fontWeight: 600 }}>{m.name}</div>
                <div style={{ fontSize: 12, opacity: 0.7, marginTop: 3 }}>{m.gen} Generation · Born {m.dob}</div>
              </div>
            ))}
            <button 
              onClick={() => setIsAddingMember(true)}
              style={{
                width: "100%", padding: "12px", marginTop: 8,
                background: "none", border: `2px dashed ${family.color}`,
                color: family.color, borderRadius: 3, cursor: "pointer",
                fontSize: 14, letterSpacing: 1
              }}
            >
              + Add Family Member
            </button>
          </div>

          <div>
            <div style={{ fontSize: 13, letterSpacing: 3, color: family.color, textTransform: "uppercase", marginBottom: 16 }}>
              {selected ? "Member Biographical Record" : "Family Overview"}
            </div>
            {selected ? (
              <div style={{ background: "#fff", border: `1px solid #DDD0B8`, borderRadius: 8, overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.08)" }}>
                {/* Profile Header */}
                <div style={{ background: `linear-gradient(135deg, ${family.color}, ${family.color}dd)`, padding: "28px 28px 24px", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", top: -40, right: -30, width: 140, height: 140, borderRadius: "50%", background: "rgba(255,255,255,0.06)" }} />
                  <div style={{ position: "absolute", bottom: -20, right: 40, width: 80, height: 80, borderRadius: "50%", background: "rgba(255,255,255,0.04)" }} />
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                    {/* Avatar */}
                    <div style={{ width: 56, height: 56, borderRadius: "50%", background: "rgba(255,255,255,0.15)", border: "2px solid rgba(255,255,255,0.3)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, color: "#fff", flexShrink: 0, backdropFilter: "blur(8px)" }}>
                      {selected.name.charAt(0)}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 22, fontFamily: "'Playfair Display', serif", color: "#fff", lineHeight: 1.2 }}>{selected.name}</div>
                      <div style={{ fontSize: 13, color: "rgba(255,255,255,0.75)", marginTop: 4, lineHeight: 1.4 }}>{selected.role}</div>
                      {/* Status Badge */}
                      <div style={{ display: "flex", gap: 8, marginTop: 10, flexWrap: "wrap" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: selected.dod ? "rgba(0,0,0,0.25)" : "rgba(76,175,80,0.3)", padding: "3px 10px", borderRadius: 20, fontSize: 10, color: "#fff", letterSpacing: 1, textTransform: "uppercase", border: `1px solid ${selected.dod ? "rgba(255,255,255,0.15)" : "rgba(76,175,80,0.5)"}` }}>
                          <span style={{ width: 6, height: 6, borderRadius: "50%", background: selected.dod ? "#aaa" : "#4CAF50" }} />
                          {selected.dod ? "Deceased" : "Living"}
                        </span>
                        <span style={{ display: "inline-flex", alignItems: "center", background: "rgba(255,255,255,0.12)", padding: "3px 10px", borderRadius: 20, fontSize: 10, color: "rgba(255,255,255,0.9)", letterSpacing: 1 }}>{selected.gen} Gen</span>
                        {selected.occupation && selected.occupation !== "—" && (
                          <span style={{ display: "inline-flex", alignItems: "center", background: "rgba(201,136,46,0.3)", padding: "3px 10px", borderRadius: 20, fontSize: 10, color: "#FFD98E", letterSpacing: 0.5 }}>⚒ {selected.occupation.split("·")[0].trim()}</span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Vital Statistics Grid */}
                <div style={{ padding: "20px 28px 0" }}>
                  <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "#9A8070", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ width: 18, height: 1, background: "#DDD0B8" }} />
                    Vital Statistics
                    <span style={{ flex: 1, height: 1, background: "#DDD0B8" }} />
                  </div>
                  <div className="responsive-vital-grid">
                    {[
                      ["Born", selected.dob || "—", "📅"],
                      ["Died", selected.dod || "—", "✝"],
                      ["Children", selected.children ?? "—", "👶"],
                      ["Spouses", selected.spouses ?? "—", "💍"],
                      ["Birth Place", selected.birthPlace || "—", "📍"],
                      ["Burial Place", selected.burialPlace || "—", "⛪"],
                    ].map(([k, v, icon]) => (
                      <div key={k} style={{ background: "#FDFAF3", padding: "10px 12px", borderRadius: 6, border: "1px solid #EDE5D0", transition: "all 0.2s" }}>
                        <div style={{ fontSize: 10, letterSpacing: 1.5, textTransform: "uppercase", color: "#9A8070", display: "flex", alignItems: "center", gap: 4 }}>{icon} {k}</div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: "#2C1810", marginTop: 3, lineHeight: 1.3 }}>{v}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Family Connections */}
                {(selected.spouseName || selected.spouseTotem) && (
                  <div style={{ padding: "16px 28px 0" }}>
                    <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "#9A8070", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 18, height: 1, background: "#DDD0B8" }} />
                      Family Connections
                      <span style={{ flex: 1, height: 1, background: "#DDD0B8" }} />
                    </div>
                    <div style={{ background: `${family.color}0a`, border: `1px solid ${family.color}22`, borderRadius: 6, padding: "14px 16px" }}>
                      {selected.spouseName && (
                        <div style={{ marginBottom: selected.spouseTotem ? 8 : 0 }}>
                          <span style={{ fontSize: 10, color: "#9A8070", letterSpacing: 1, textTransform: "uppercase" }}>Spouse(s): </span>
                          <span style={{ fontSize: 14, color: "#2C1810", fontWeight: 500 }}>{selected.spouseName}</span>
                        </div>
                      )}
                      {selected.spouseTotem && (
                        <div style={{ marginBottom: selected.weddingDate ? 8 : 0 }}>
                          <span style={{ fontSize: 10, color: "#9A8070", letterSpacing: 1, textTransform: "uppercase" }}>Muera (Totem): </span>
                          <span style={{ fontSize: 14, color: family.color, fontWeight: 500 }}>{selected.spouseTotem}</span>
                        </div>
                      )}
                      {selected.weddingDate && (
                        <div>
                          <span style={{ fontSize: 10, color: "#9A8070", letterSpacing: 1, textTransform: "uppercase" }}>Wedding: </span>
                          <span style={{ fontSize: 13, color: "#2C1810" }}>{selected.weddingDate}</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Baptism Info */}
                {(selected.baptismDate || selected.baptismName) && (
                  <div style={{ padding: "16px 28px 0" }}>
                    <div style={{ display: "flex", gap: 12 }}>
                      {selected.baptismName && (
                        <div style={{ flex: 1, background: "#F0F4FF", border: "1px solid #D8E2F8", borderRadius: 6, padding: "10px 14px" }}>
                          <div style={{ fontSize: 10, color: "#5C6A8A", letterSpacing: 1, textTransform: "uppercase" }}>Baptism Name</div>
                          <div style={{ fontSize: 15, fontWeight: 600, color: "#2C3E6B", marginTop: 2 }}>{selected.baptismName}</div>
                        </div>
                      )}
                      {selected.baptismDate && (
                        <div style={{ flex: 1, background: "#F0F4FF", border: "1px solid #D8E2F8", borderRadius: 6, padding: "10px 14px" }}>
                          <div style={{ fontSize: 10, color: "#5C6A8A", letterSpacing: 1, textTransform: "uppercase" }}>Baptism Date</div>
                          <div style={{ fontSize: 15, fontWeight: 600, color: "#2C3E6B", marginTop: 2 }}>{selected.baptismDate}</div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Historical Notes */}
                {selected.notes && (
                  <div style={{ padding: "16px 28px 0" }}>
                    <div style={{ fontSize: 11, letterSpacing: 3, textTransform: "uppercase", color: "#9A8070", marginBottom: 10, display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ width: 18, height: 1, background: "#DDD0B8" }} />
                      Historical Notes
                      <span style={{ flex: 1, height: 1, background: "#DDD0B8" }} />
                    </div>
                    <div style={{ background: "#FFFDF7", border: "1px solid #EDE5D0", borderLeft: `3px solid ${family.color}`, borderRadius: "0 6px 6px 0", padding: "14px 16px", fontSize: 14, color: "#4A3628", lineHeight: 1.7, fontStyle: "italic" }}>
                      "{selected.notes}"
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                <div style={{ padding: "20px 28px 24px", display: "flex", gap: 10 }}>
                  <button 
                    onClick={() => setEditingMember(selected)}
                    style={{ flex: 1, padding: "12px 20px", background: `linear-gradient(135deg, ${family.color}, ${family.color}cc)`, color: "#F9F0E1", border: "none", borderRadius: 6, cursor: "pointer", fontSize: 13, letterSpacing: 1, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.2s", boxShadow: `0 4px 12px ${family.color}44` }}
                  >
                    ✏️ Edit Record
                  </button>
                  <button 
                    onClick={() => setLineageMember(selected)}
                    style={{ flex: 1, padding: "12px 20px", background: "rgba(44,24,16,0.04)", color: family.color, border: `1.5px solid ${family.color}55`, borderRadius: 6, cursor: "pointer", fontSize: 13, letterSpacing: 1, fontWeight: 600, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.2s" }}
                  >
                    🌳 View Lineage
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ background: "#fff", border: `1px solid #DDD0B8`, borderRadius: 8, padding: "48px 28px", textAlign: "center" }}>
                <div style={{ width: 80, height: 80, borderRadius: "50%", background: `${family.color}12`, margin: "0 auto 20px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 36 }}>🌳</div>
                <div style={{ fontSize: 20, color: "#2C1810", fontFamily: "'Playfair Display', serif", marginBottom: 8 }}>Select a Family Member</div>
                <div style={{ fontSize: 14, color: "#9A8070", lineHeight: 1.6 }}>Click any name on the left to view their biographical record,<br/>edit their details, or trace their ancestral lineage</div>
                <div style={{ display: "flex", gap: 8, justifyContent: "center", marginTop: 20 }}>
                  {["📜 Records","🔗 Lineage","✏️ Edit"].map(badge => (
                    <span key={badge} style={{ background: "#F9F0E1", border: "1px solid #DDD0B8", borderRadius: 20, padding: "5px 14px", fontSize: 12, color: "#7A6050" }}>{badge}</span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Lineage Modal — Ancestral Journey ──────────────────────────────
function LineageModal({ member, family, members, onClose }) {
  const getLineage = (m) => {
    const chain = [m];
    let current = m;
    for (let i = 0; i < 5; i++) {
      if (current.gen === "1st") break;
      const role = current.role || "";
      let parentName = "";
      if (role.includes("Son of ")) parentName = role.split("Son of ")[1].split(" ·")[0].split(" ·")[0];
      if (role.includes("Daughter of ")) parentName = role.split("Daughter of ")[1].split(" ·")[0];
      if (parentName) {
        const parent = members.find(pm => pm.name.includes(parentName));
        if (parent) { chain.push(parent); current = parent; continue; }
      }
      const prevGenNum = parseInt(current.gen) - 1;
      if (prevGenNum >= 1) {
        const fallbackParent = members.find(pm => pm.gen.startsWith(String(prevGenNum)));
        if (fallbackParent) { chain.push(fallbackParent); current = fallbackParent; continue; }
      }
      break;
    }
    return chain.reverse();
  };

  const chain = getLineage(member);

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1100,
      background: "rgba(12,4,2,0.94)", backdropFilter: "blur(20px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, animation: "fadeInUp 0.3s ease-out"
    }}>
      <div style={{
        background: "#F5EDD8", width: "100%", maxWidth: 580,
        borderRadius: 16, overflow: "hidden", position: "relative",
        boxShadow: "0 40px 80px rgba(0,0,0,0.6)",
        maxHeight: "90vh", display: "flex", flexDirection: "column"
      }}>
        {/* Header */}
        <div style={{ background: `linear-gradient(135deg, ${family.color}, ${family.color}cc)`, padding: "28px 32px", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", top: -30, right: -20, width: 120, height: 120, borderRadius: "50%", background: "rgba(255,255,255,0.05)" }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>🌳 Ancestral Journey</div>
              <h2 style={{ color: "#fff", fontSize: 22, fontFamily: "'Playfair Display', serif", margin: 0 }}>
                Lineage of {member.name}
              </h2>
              <div style={{ color: "rgba(255,255,255,0.6)", fontSize: 12, marginTop: 6 }}>
                Tracing {chain.length} generations from {chain[0]?.name || "origin"} 
              </div>
            </div>
            <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", fontSize: 18, cursor: "pointer", width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
          </div>
        </div>

        {/* Timeline */}
        <div style={{ padding: "32px 36px", overflowY: "auto", flex: 1 }}>
          {chain.map((m, i) => {
            const isLast = i === chain.length - 1;
            const isFirst = i === 0;
            return (
              <div key={i} style={{ display: "flex", gap: 20, position: "relative", paddingBottom: isLast ? 0 : 28 }}>
                {/* Connector line */}
                {!isLast && (
                  <div style={{ 
                    position: "absolute", left: 19, top: 40, bottom: 0, 
                    width: 2, background: `linear-gradient(to bottom, ${family.color}88, ${family.color}22)` 
                  }} />
                )}
                
                {/* Node */}
                <div style={{ flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div style={{ 
                    width: 40, height: 40, borderRadius: "50%", 
                    background: isLast ? `linear-gradient(135deg, ${family.color}, ${family.color}bb)` : isFirst ? "#2C1810" : "#fff",
                    border: `3px solid ${family.color}`,
                    zIndex: 2,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    color: (isLast || isFirst) ? "#fff" : family.color,
                    fontSize: 14, fontWeight: 800,
                    boxShadow: isLast ? `0 4px 16px ${family.color}44` : "0 2px 8px rgba(0,0,0,0.1)"
                  }}>
                    {isFirst ? "👑" : m.gen.charAt(0)}
                  </div>
                </div>

                {/* Card */}
                <div style={{ 
                  flex: 1, background: isLast ? `${family.color}0c` : "#fff", 
                  border: `1px solid ${isLast ? family.color + "33" : "#DDD0B8"}`,
                  borderRadius: 10, padding: "14px 18px",
                  boxShadow: isLast ? `0 4px 16px ${family.color}15` : "0 2px 8px rgba(0,0,0,0.04)",
                  transition: "all 0.2s"
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                    <div>
                      <div style={{ fontSize: 17, fontWeight: 700, color: "#2C1810", fontFamily: "'Playfair Display', serif" }}>
                        {m.name}
                      </div>
                      <div style={{ fontSize: 12, color: family.color, fontWeight: 500, marginTop: 2 }}>{m.role}</div>
                    </div>
                    <span style={{ background: `${family.color}15`, color: family.color, fontSize: 10, padding: "2px 8px", borderRadius: 10, fontWeight: 700, letterSpacing: 0.5 }}>{m.gen} Gen</span>
                  </div>
                  
                  {/* Mini Stats Row */}
                  <div style={{ display: "flex", gap: 10, marginTop: 10, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 11, color: "#7A6050", display: "flex", alignItems: "center", gap: 3 }}>📅 {m.dob || "—"}</span>
                    {m.dod && <span style={{ fontSize: 11, color: "#7A6050", display: "flex", alignItems: "center", gap: 3 }}>✝ {m.dod}</span>}
                    {m.spouseName && <span style={{ fontSize: 11, color: "#7A6050", display: "flex", alignItems: "center", gap: 3 }}>💍 {m.spouseName.split(",")[0]}</span>}
                    {m.birthPlace && <span style={{ fontSize: 11, color: "#7A6050", display: "flex", alignItems: "center", gap: 3 }}>📍 {m.birthPlace.split(",")[0]}</span>}
                    {m.occupation && m.occupation !== "—" && <span style={{ fontSize: 11, color: "#7A6050", display: "flex", alignItems: "center", gap: 3 }}>⚒ {m.occupation.split("·")[0].trim().substring(0,24)}</span>}
                  </div>

                  {/* Notes Preview (only for selected member) */}
                  {isLast && m.notes && (
                    <div style={{ marginTop: 10, fontSize: 12, color: "#5C3D2A", lineHeight: 1.6, background: "#FFFDF7", borderLeft: `2px solid ${family.color}44`, padding: "8px 12px", borderRadius: "0 6px 6px 0", fontStyle: "italic" }}>
                      "{m.notes.substring(0, 200)}{m.notes.length > 200 ? "..." : ""}"
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 32px 24px", borderTop: "1px solid #DDD0B8", display: "flex", gap: 12 }}>
          <div style={{ flex: 1, fontSize: 11, color: "#9A8070", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: family.color }} />
            Shava Sarirambi · Mhofu Yomukono
          </div>
          <button 
            onClick={onClose}
            style={{ padding: "10px 24px", background: `linear-gradient(135deg, ${family.color}, ${family.color}cc)`, border: "none", borderRadius: 8, color: "#F9F0E1", cursor: "pointer", fontSize: 13, fontWeight: 600, letterSpacing: 0.5 }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Edit Member Modal Overlay ───────────────────────────────────────────
function EditMemberModal({ member, family, onClose, onSave, isNew }) {
  const [formData, setFormData] = useState({ ...member });
  const [activeTab, setActiveTab] = useState("personal");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const inputStyle = { width: "100%", padding: "10px 14px", border: "1px solid #DDD0B8", borderRadius: 6, fontSize: 14, color: "#2C1810", background: "#fff", transition: "all 0.2s" };
  const labelStyle = { display: "block", fontSize: 11, color: "#7A6050", textTransform: "uppercase", letterSpacing: 1, marginBottom: 6, fontWeight: 600 };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(12,4,2,0.85)", backdropFilter: "blur(12px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, animation: "fadeInUp 0.3s ease-out"
    }}>
      <div style={{
        background: "#F5EDD8", width: "100%", maxWidth: 680,
        borderRadius: 12, overflow: "hidden", position: "relative",
        boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
      }}>
        {/* Header */}
        <div style={{ background: `linear-gradient(135deg, ${family.color}, ${family.color}dd)`, padding: "24px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Family Record Management</div>
            <h2 style={{ color: "#fff", fontSize: 24, fontFamily: "'Playfair Display', serif", margin: 0 }}>
              {isNew ? "Add New Member" : `Edit Record: ${member.name.split(" ")[0]}`}
            </h2>
          </div>
          <button onClick={onClose} style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", color: "#fff", fontSize: 18, cursor: "pointer", width: 36, height: 36, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>×</button>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", background: "#EAE0CA", borderBottom: "1px solid #DDD0B8", padding: "0 16px" }}>
          {[
            { id: "personal", label: "👤 Personal Details" },
            { id: "family", label: "🤝 Family & Marriage" },
            { id: "history", label: "📜 Historical Data" }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                background: activeTab === tab.id ? "#F5EDD8" : "transparent",
                border: "none", borderTop: `3px solid ${activeTab === tab.id ? family.color : "transparent"}`,
                padding: "16px 20px", fontSize: 13, fontWeight: activeTab === tab.id ? 700 : 500,
                color: activeTab === tab.id ? "#2C1810" : "#7A6050",
                cursor: "pointer", borderRadius: "6px 6px 0 0", marginTop: 4, transition: "all 0.2s"
              }}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: "32px", display: "flex", flexDirection: "column", height: 420 }}>
          
          <div style={{ flex: 1, overflowY: "auto", paddingRight: 10 }}>
            {activeTab === "personal" && (
              <div className="responsive-modal-grid">
                <div style={{ gridColumn: "span 2" }}>
                  <label style={labelStyle}>Full Name</label>
                  <input name="name" value={formData.name || ""} onChange={handleChange} style={{...inputStyle, fontSize: 16, fontWeight: 600}} placeholder="e.g. Munyeniwa Chivoyo Maveneka" />
                </div>
                <div>
                  <label style={labelStyle}>Generation</label>
                  <input name="gen" value={formData.gen || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. 1st" />
                </div>
                <div>
                  <label style={labelStyle}>Role / Title</label>
                  <input name="role" value={formData.role || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. Patriarch / Son of X" />
                </div>
                <div>
                  <label style={labelStyle}>Year of Birth</label>
                  <input name="dob" value={formData.dob || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. c.1840 or 12.06.1928" />
                </div>
                <div>
                  <label style={labelStyle}>Year of Death</label>
                  <input name="dod" value={formData.dod || ""} onChange={handleChange} style={inputStyle} placeholder="Leave blank if living" />
                </div>
                <div>
                  <label style={labelStyle}>Occupation / Career</label>
                  <input name="occupation" value={formData.occupation || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. Primary Teacher" />
                </div>
              </div>
            )}

            {activeTab === "family" && (
              <div className="responsive-modal-grid">
                <div style={{ gridColumn: "span 2" }}>
                  <label style={labelStyle}>Known Spouse(s) / Partners</label>
                  <input name="spouseName" value={formData.spouseName || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. VaZvihai, Zezi" />
                </div>
                <div>
                  <label style={labelStyle}>Spouse's Mutupo (Totem)</label>
                  <input name="spouseTotem" value={formData.spouseTotem || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. Ngara, Shumba" />
                </div>
                <div>
                  <label style={labelStyle}>Wedding Date</label>
                  <input name="weddingDate" value={formData.weddingDate || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. 28.11.1946" />
                </div>
                <div>
                  <label style={labelStyle}>Number of Spouses</label>
                  <input name="spouses" type="number" value={formData.spouses || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. 1" />
                </div>
                <div>
                  <label style={labelStyle}>Number of Children</label>
                  <input name="children" type="number" value={formData.children || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. 5" />
                </div>
              </div>
            )}

            {activeTab === "history" && (
              <div className="responsive-modal-grid">
                <div>
                  <label style={labelStyle}>Place of Birth</label>
                  <input name="birthPlace" value={formData.birthPlace || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. Muzondo Village" />
                </div>
                <div>
                  <label style={labelStyle}>Burial Place</label>
                  <input name="burialPlace" value={formData.burialPlace || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. Gokomere Cemetery" />
                </div>
                <div>
                  <label style={labelStyle}>Baptism Name</label>
                  <input name="baptismName" value={formData.baptismName || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. Johannes" />
                </div>
                <div>
                  <label style={labelStyle}>Baptism Date / Place</label>
                  <input name="baptismDate" value={formData.baptismDate || ""} onChange={handleChange} style={inputStyle} placeholder="e.g. 16.03.1945 at Holy Cross" />
                </div>
                <div style={{ gridColumn: "span 2" }}>
                  <label style={labelStyle}>Biographical Notes & History</label>
                  <textarea name="notes" value={formData.notes || ""} onChange={handleChange} style={{...inputStyle, height: 100, resize: "vertical", fontFamily: "inherit"}} placeholder="Enter historical anecdotes, stories, or significant life events..." />
                </div>
              </div>
            )}
          </div>

          <div style={{ display: "flex", gap: 14, paddingTop: 24, borderTop: "1px solid #DDD0B8", marginTop: "auto" }}>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: "14px", background: "transparent", border: "1px solid #C4B59D", borderRadius: 8, color: "#7A6050", cursor: "pointer", fontWeight: 600, fontSize: 13, letterSpacing: 1 }}>Cancel</button>
            <button type="submit" style={{ flex: 2, padding: "14px", background: `linear-gradient(135deg, ${family.color}, ${family.color}dd)`, color: "#F9F0E1", border: "none", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 13, letterSpacing: 1, boxShadow: `0 4px 12px ${family.color}44` }}>💾 Save Record</button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ─── Login Modal Overlay ──────────────────────────────────────────────────
function LoginModal({ family, onClose, onLogin }) {
  const [userName, setUserName] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (userName.trim()) {
      onLogin(family, userName);
    }
  };

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(12,4,2,0.85)", backdropFilter: "blur(12px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20
    }}>
      <div style={{
        background: "#F5EDD8", width: "100%", maxWidth: 440,
        borderRadius: 8, overflow: "hidden", position: "relative",
        boxShadow: "0 30px 60px rgba(0,0,0,0.5)",
        animation: "fadeInUp 0.5s ease-out"
      }}>
        <div style={{ background: family.color, padding: "40px 32px", textAlign: "center" }}>
          <div style={{ color: "rgba(255,255,255,0.7)", fontSize: 13, letterSpacing: 4, textTransform: "uppercase", marginBottom: 8 }}>Portal Access</div>
          <h2 style={{ color: "#fff", fontSize: 32, fontFamily: "'Playfair Display', serif", margin: 0 }}>{family.name} Family</h2>
        </div>
        
        <form onSubmit={handleSubmit} style={{ padding: "40px 32px" }}>
          <div style={{ marginBottom: 24 }}>
            <label style={{ display: "block", fontSize: 13, color: "#7A6050", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Authorized Name</label>
            <input 
              type="text" 
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="Enter your full name"
              style={{
                width: "100%", padding: "14px 18px", background: "#fff",
                border: "1px solid #DDD0B8", borderRadius: 4, fontSize: 16,
                fontFamily: "Georgia, serif", outline: "none"
              }}
            />
          </div>
          <div style={{ marginBottom: 32 }}>
            <label style={{ display: "block", fontSize: 13, color: "#7A6050", textTransform: "uppercase", letterSpacing: 1, marginBottom: 8 }}>Secret Key</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: "100%", padding: "14px 18px", background: "#fff",
                border: "1px solid #DDD0B8", borderRadius: 4, fontSize: 16,
                fontFamily: "Georgia, serif", outline: "none"
              }}
            />
          </div>
          
          <div style={{ display: "flex", gap: 12 }}>
            <button 
              type="button" 
              onClick={onClose}
              style={{ 
                flex: 1, padding: "14px", background: "transparent", color: "#5C3D2A",
                border: "1px solid #DDD0B8", borderRadius: 4, cursor: "pointer",
                fontSize: 14, fontWeight: 600
              }}>Cancel</button>
            <button 
              type="submit"
              style={{ 
                flex: 2, padding: "14px", background: family.color, color: "#F9F0E1",
                border: "none", borderRadius: 4, cursor: "pointer",
                fontSize: 14, fontWeight: 600, letterSpacing: 1
              }}>Verify &amp; Enter</button>
          </div>
          
          <p style={{ marginTop: 24, fontSize: 13, color: "#7A6050", textAlign: "center", lineHeight: 1.5 }}>
            Access restricted to members of the <strong>{family.name}</strong> lineage.
          </p>
        </form>
      </div>
    </div>
  );
}

// ─── Main Landing Page ────────────────────────────────────────────────────
export default function App() {
  const [loginFamily, setLoginFamily] = useState(null);
  const [loggedIn, setLoggedIn] = useState(null);
  const [loggedUser, setLoggedUser] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [showAddEntry, setShowAddEntry] = useState(false);
  const [addEntryMode] = useState('member');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleLogin = (family, name) => {
    setLoggedIn(family);
    setLoggedUser(name);
    setLoginFamily(null);
  };

  const handleAddMember = async (memberData, imageFile) => {
    try {
      await familyMembersService.createWithImage(memberData, imageFile);
      alert('Family member added successfully!');
    } catch (error) {
      console.error('Error adding member:', error);
      alert('Failed to add member. The database may not be configured yet.');
    }
  };

  const handleAddFamily = async (familyData) => {
    try {
      await familiesService.create(familyData);
      alert('Family added successfully!');
    } catch (error) {
      console.error('Error adding family:', error);
      alert('Failed to add family. The database may not be configured yet.');
    }
  };

  if (loggedIn) {
    return <FamilyTreeView key={loggedIn.id} family={loggedIn} user={loggedUser} onLogout={() => { setLoggedIn(null); setLoggedUser(""); }} />;
  }

  return (
    <div style={{ fontFamily: "'Crimson Text', Georgia, serif", background: "#F5EDD8", minHeight: "100vh" }}>
      {loginFamily && <LoginModal family={loginFamily} onClose={() => setLoginFamily(null)} onLogin={handleLogin} />}
      <AddEntryModal
        isOpen={showAddEntry}
        onClose={() => setShowAddEntry(false)}
        mode={addEntryMode}
        families={FAMILIES}
        onAddMember={handleAddMember}
        onAddFamily={handleAddFamily}
      />
      <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400&family=Crimson+Text:ital,wght@0,400;0,600;1,400&display=swap" rel="stylesheet" />


      {/* Sticky nav */}
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
        background: "#F5EDD8",
        borderBottom: "1px solid #DDD0B8",
        transition: "all 0.3s",
        padding: scrolled ? "14px 48px" : "20px 48px",
        display: "flex", justifyContent: "space-between", alignItems: "center"
      }}>
        <div style={{ fontSize: 13, letterSpacing: 4, color: "#8B3A2A", textTransform: "uppercase", fontWeight: 600 }}>
          Maveneka · Sarirambi
        </div>
        <div style={{ display: "flex", gap: 32 }}>
          {[["History","history"],["Families","families"],["Archive","archive"],["Contact","contact"]].map(([label, id]) => (
            <span
              key={id}
              onClick={() => {
                const el = document.getElementById(id);
                if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              style={{
                fontSize: 14, color: "#5C3D2A",
                cursor: "pointer", letterSpacing: 1,
                transition: "color 0.3s, opacity 0.2s",
                fontWeight: 600,
              }}
              onMouseEnter={e => e.target.style.color = "#C9882E"}
              onMouseLeave={e => e.target.style.color = "#5C3D2A"}
            >{label}</span>
          ))}
          <button
            onClick={() => setShowAddEntry(true)}
            style={{
              background: "#3498db", color: "#fff", border: "none",
              padding: "8px 16px", borderRadius: 4, cursor: "pointer",
              fontSize: 13, fontWeight: 600, letterSpacing: 0.5,
              display: "flex", alignItems: "center", gap: 6,
              boxShadow: "0 2px 8px rgba(52,152,219,0.3)"
            }}
          >
            <span>+</span> Add Entry
          </button>
        </div>
      </nav>

      {/* Hero */}
      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInLeft {
          from { opacity: 0; transform: translateX(-50px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes floatingIcon {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          25% { transform: translateY(-8px) rotate(2deg); }
          75% { transform: translateY(4px) rotate(-2deg); }
        }
        @keyframes zoomInPhoto {
          from { transform: scale(1.08); opacity: 0.7; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes pulseRing {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.5; transform: scale(1.4); }
        }
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes floatBadge {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-6px); }
        }
        @keyframes devCredit {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scanline {
          0% { top: -5%; }
          100% { top: 105%; }
        }
      `}</style>

      <div style={{
        minHeight: "100vh", position: "relative", overflow: "hidden",
        display: "flex", flexDirection: "column",
      }}>
        {/* Full-bleed photo background */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 0,
          animation: "zoomInPhoto 2s cubic-bezier(0.23,1,0.32,1) forwards",
        }}>
          <img
            src="data:image/png;base64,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"
            alt="Shava Eland"
            style={{
              width: "100%", height: "100%",
              objectFit: "cover", objectPosition: "50% 35%",
              display: "block",
            }}
          />
        </div>

        {/* Overlays */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 1,
          background: "linear-gradient(to right, rgba(16,6,2,0.95) 0%, rgba(16,6,2,0.7) 55%, rgba(16,6,2,0.2) 100%)",
        }} />
        <div style={{
          position: "absolute", bottom: 0, left: 0, right: 0, height: "45%", zIndex: 2,
          background: "linear-gradient(to top, rgba(16,6,2,0.98) 0%, transparent 100%)",
        }} />
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "20%", zIndex: 2,
          background: "linear-gradient(to bottom, rgba(16,6,2,0.85) 0%, transparent 100%)",
        }} />

        {/* Scanline */}
        <div style={{ position: "absolute", inset: 0, zIndex: 3, pointerEvents: "none", overflow: "hidden" }}>
          <div style={{
            position: "absolute", left: 0, right: 0, height: "4px",
            background: "linear-gradient(to bottom, transparent, rgba(201,136,46,0.07), transparent)",
            animation: "scanline 7s linear infinite",
          }} />
        </div>

        {/* Diagonal pattern */}
        <div style={{
          position: "absolute", inset: 0, zIndex: 3, opacity: 0.025, pointerEvents: "none",
          backgroundImage: "repeating-linear-gradient(45deg, #C9882E 0, #C9882E 1px, transparent 0, transparent 50%)",
          backgroundSize: "20px 20px",
        }} />

        {/* Main content */}
        <div className="responsive-hero-padding" style={{
          position: "relative", zIndex: 10, flex: 1,
          display: "flex", flexDirection: "column", justifyContent: "center",
          maxWidth: 820,
        }}>
          {/* Totem pill */}
          <div style={{
            display: "inline-flex", alignItems: "center", gap: 10,
            background: "rgba(201,136,46,0.15)", border: "1px solid rgba(201,136,46,0.4)",
            padding: "7px 18px", borderRadius: 2, marginBottom: 32, width: "fit-content",
            animation: "fadeInDown 0.9s cubic-bezier(0.23,1,0.32,1) 0.2s both",
          }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#C9882E", display: "inline-block" }} />
            <span style={{ fontSize: 11, letterSpacing: 4, color: "#C9882E", textTransform: "uppercase", fontFamily: "Georgia, serif" }}>
              Shava · Sarirambi · Mhofu Yomukono
            </span>
          </div>

          <h1 style={{
            fontSize: "clamp(50px, 7vw, 90px)",
            fontFamily: "'Playfair Display', 'Times New Roman', serif",
            color: "#FFFFFF", lineHeight: 1.05, margin: "0 0 6px 0", fontWeight: 900,
            textShadow: "0 2px 14px rgba(0,0,0,0.4)",
            animation: "fadeInLeft 1s cubic-bezier(0.23,1,0.32,1) 0.45s both",
          }}>
            The Maveneka
          </h1>
          <h1 style={{
            fontSize: "clamp(50px, 7vw, 90px)",
            fontFamily: "'Playfair Display', 'Times New Roman', serif",
            color: "#E5A030", lineHeight: 1.05, margin: "0 0 32px 0",
            fontWeight: 400, fontStyle: "italic",
            textShadow: "0 2px 14px rgba(0,0,0,0.4)",
            animation: "fadeInLeft 1s cubic-bezier(0.23,1,0.32,1) 0.6s both",
          }}>
            Family Archive
          </h1>

          <p style={{
            fontSize: 19, color: "rgba(255,255,255,0.85)", lineHeight: 1.75,
            maxWidth: 500, margin: "0 0 48px 0",
            fontFamily: "'Crimson Text', Georgia, serif",
            animation: "fadeInLeft 1s cubic-bezier(0.23,1,0.32,1) 0.75s both",
          }}>
            A living record of five generations — honouring the lineage of{" "}
            <em style={{ color: "#E5A030", fontWeight: 600 }}>Munyeniwa Chivoyo Maveneka</em>,
            guardian of the <em style={{ color: "#E5A030", fontWeight: 600 }}>Shava Sarirambi</em> totem.
          </p>

          <div style={{
            display: "flex", gap: 16, flexWrap: "wrap",
            animation: "fadeInUp 1s cubic-bezier(0.23,1,0.32,1) 0.9s both",
          }}>
            <button 
              onClick={() => {
                const el = document.getElementById("families");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                padding: "15px 38px", background: "#E5A030", color: "#1A0A04",
              border: "none", borderRadius: 2, cursor: "pointer",
              fontSize: 13, letterSpacing: 2, fontWeight: 700, textTransform: "uppercase",
              fontFamily: "Georgia, serif",
            }}>
              Enter Family Portal
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById("history");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
              style={{
                padding: "15px 38px", background: "transparent", color: "#FFFFFF",
              border: "1px solid rgba(255,255,255,0.5)", borderRadius: 2, cursor: "pointer",
              fontSize: 13, letterSpacing: 2, fontWeight: 600, textTransform: "uppercase",
              fontFamily: "Georgia, serif",
            }}>
              Our History
            </button>
          </div>

          {/* Stats */}
          <div style={{
            display: "flex", gap: 40, marginTop: 64, flexWrap: "wrap",
            animation: "fadeInUp 1s cubic-bezier(0.23,1,0.32,1) 1.05s both",
          }}>
            {[["292+","Documented Members"],["5","Family Branches"],["4+","Generations"],["1800s","Origins"]].map(([num, lbl]) => (
              <div key={lbl}>
                <div style={{ fontSize: 26, fontFamily: "'Playfair Display', serif", color: "#C9882E", fontWeight: 700, lineHeight: 1 }}>{num}</div>
                <div style={{ fontSize: 10, letterSpacing: 2, color: "rgba(249,240,225,0.45)", textTransform: "uppercase", marginTop: 5 }}>{lbl}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Developer credit badge — animated bottom right */}
        <div style={{
          position: "absolute", bottom: 36, right: 52, zIndex: 20,
          animation: "devCredit 1s cubic-bezier(0.23,1,0.32,1) 1.8s both",
        }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 12,
            background: "rgba(12,4,2,0.72)", backdropFilter: "blur(14px)",
            border: "1px solid rgba(201,136,46,0.35)",
            padding: "11px 20px", borderRadius: 4,
            animation: "floatBadge 4s ease-in-out 2.8s infinite",
          }}>
            {/* Pulsing dot */}
            <div style={{ position: "relative", width: 10, height: 10, flexShrink: 0 }}>
              <div style={{
                position: "absolute", inset: 0, borderRadius: "50%",
                background: "rgba(201,136,46,0.4)",
                animation: "pulseRing 2s ease-in-out infinite",
              }} />
              <div style={{
                position: "absolute", inset: "2px", borderRadius: "50%",
                background: "#C9882E",
              }} />
            </div>
            <div>
              <div style={{
                fontSize: 9, letterSpacing: 3, color: "rgba(201,136,46,0.55)",
                textTransform: "uppercase", marginBottom: 3, fontFamily: "Georgia, serif",
              }}>
                Site developed by
              </div>
              <div style={{
                fontSize: 14, fontFamily: "'Playfair Display', serif",
                fontWeight: 600, letterSpacing: 0.5,
                background: "linear-gradient(90deg, #F9F0E1 0%, #C9882E 40%, #F9E4A0 65%, #F9F0E1 100%)",
                backgroundSize: "200% auto",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                animation: "shimmer 3.5s linear 3s infinite",
              }}>
                Tanaka &amp; Marve
              </div>
            </div>
          </div>
        </div>

        {/* Bottom border */}
        <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 20 }}>
          <AfricanBorder />
        </div>
      </div>

      {/* History strip */}
      <div id="history" className="responsive-history-padding" style={{ background: "#2C1810" }}>
        <div className="responsive-split-grid" style={{ maxWidth: 1000, margin: "0 auto" }}>
          <div>
            <div style={{ fontSize: 12, letterSpacing: 4, color: "#C9882E", textTransform: "uppercase", marginBottom: 16 }}>Origins</div>
            <h2 style={{ fontSize: 32, fontFamily: "'Playfair Display', serif", color: "#F9F0E1", margin: "0 0 20px 0", lineHeight: 1.3 }}>
              From Buhera to the South
            </h2>
            <p style={{ color: "rgba(249,240,225,0.7)", lineHeight: 1.8, fontSize: 17 }}>
              The Maveneka family traces its origins to the <em>vaera Shava</em> people of Buhera, who migrated southwards, 
              earning the chidau of <strong style={{ color: "#C9882E" }}>Sarirambi</strong> — "those who remained behind" — along the way.
            </p>
          </div>
          <div>
            <div style={{ fontSize: 12, letterSpacing: 4, color: "#C9882E", textTransform: "uppercase", marginBottom: 16 }}>The Name</div>
            <h2 style={{ fontSize: 32, fontFamily: "'Playfair Display', serif", color: "#F9F0E1", margin: "0 0 20px 0", lineHeight: 1.3 }}>
              He Who Lit The Torches
            </h2>
            <p style={{ color: "rgba(249,240,225,0.7)", lineHeight: 1.8, fontSize: 17 }}>
              Chivoyo earned the name <em>Maveneka</em> by chasing Ndebele raiders from Chief Chivi's cattle — 
              brandishing flaming mukonde branches in each hand. Chief Chivi declared: <em style={{ color: "rgba(201,136,46,0.9)" }}>"akavheneka mwenje muvengi akatiza."</em>
            </p>
          </div>
        </div>
      </div>

      <AfricanBorder />

      {/* Family Portals */}
      <div id="families" className="responsive-section-padding" style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 60 }}>
          <div style={{ fontSize: 12, letterSpacing: 4, color: "#8B3A2A", textTransform: "uppercase", marginBottom: 14 }}>The Five Family Lines</div>
          <h2 style={{ fontSize: "clamp(32px, 5vw, 54px)", fontFamily: "'Playfair Display', serif", color: "#2C1810", margin: 0, lineHeight: 1.2 }}>
            Sons of Chivoyo Maveneka
          </h2>
          <p style={{ fontSize: 18, color: "#7A6050", marginTop: 16, maxWidth: 560, margin: "16px auto 0" }}>
            Each family line has its own portal. Log in to view, update, and contribute to your branch of the tree.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 24 }}>
          {FAMILIES.map((fam, i) => (
            <div key={fam.id}
              style={{
                background: "#fff",
                border: "1px solid #DDD0B8",
                borderTop: `4px solid ${fam.color}`,
                borderRadius: 4,
                padding: "32px 24px",
                cursor: "pointer",
                transition: "transform 0.2s, box-shadow 0.2s",
                textAlign: "center",
                position: "relative",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = `0 20px 40px rgba(44,24,16,0.15)`; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
              onClick={() => setLoginFamily(fam)}
            >
              {fam.id === "chivandire" && (
                <div style={{
                  position: "absolute", top: -12, right: 12,
                  background: "#8B3A2A", color: "#fff", padding: "4px 8px",
                  borderRadius: 2, fontSize: 10, fontWeight: 700, letterSpacing: 1,
                  textTransform: "uppercase", boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
                }}>Updated</div>
              )}

              {/* Roman numeral */}
              <div style={{ fontSize: 13, color: fam.color, letterSpacing: 3, marginBottom: 12, opacity: 0.6 }}>
                {["I", "II", "III", "IV", "V"][i]}
              </div>
              <div style={{ fontSize: 28, fontFamily: "'Playfair Display', serif", color: "#2C1810", fontWeight: 700, marginBottom: 8 }}>
                {fam.name}
              </div>
              <div style={{ fontSize: 13, color: "#7A6050", marginBottom: 20, lineHeight: 1.5 }}>
                {fam.ancestor}
              </div>
              <div style={{ display: "flex", justifyContent: "center", gap: 8, marginBottom: 24 }}>
                <span style={{ background: `${fam.color}15`, color: fam.color, padding: "4px 10px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                  {fam.members} members
                </span>
              </div>
              <button style={{
                width: "100%", padding: "11px", background: fam.color, color: "#F9F0E1",
                border: "none", borderRadius: 3, fontSize: 13, letterSpacing: 2,
                textTransform: "uppercase", cursor: "pointer", fontFamily: "'Crimson Text', Georgia, serif"
              }}>Sign In</button>
            </div>
          ))}
        </div>
      </div>

      {/* Animated Family Tree Section */}
      <AnimatedFamilyTree />

      {/* Features */}
      <div id="archive" style={{ padding: "80px 48px", maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <h2 style={{ fontSize: 38, fontFamily: "'Playfair Display', serif", color: "#2C1810", margin: 0 }}>A Living Archive</h2>
          <p style={{ fontSize: 17, color: "#7A6050", marginTop: 12 }}>Built to grow with the family, forever.</p>
        </div>
        
        {/* PDF Download Section */}
        <PDFDownload families={FAMILIES} members={TREE_MEMBERS} />
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 28, marginTop: 32 }}>
          {[
            { icon: "🌳", title: "Interactive Tree", desc: "Navigate your lineage from the 1st generation patriarch down to present day." },
            { icon: "✏️", title: "Family Updates", desc: "Authorized members can add births, marriages, and life events in real time." },
            { icon: "🔒", title: "Family Privacy", desc: "Each family branch controls their own data, visible only to their members." },
            { icon: "📜", title: "Historical Archive", desc: "Preserving the oral histories, Gokomere Mission records, and written accounts." },
          ].map((f, i) => (
            <div key={i} style={{ background: "#fff", border: "1px solid #DDD0B8", borderRadius: 4, padding: "28px 24px" }}>
              <div style={{ fontSize: 36, marginBottom: 14 }}>{f.icon}</div>
              <div style={{ fontSize: 20, fontFamily: "'Playfair Display', serif", color: "#2C1810", marginBottom: 10 }}>{f.title}</div>
              <div style={{ fontSize: 15, color: "#7A6050", lineHeight: 1.7 }}>{f.desc}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div id="contact" style={{ background: "#2C1810" }}>
        <AfricanBorder />
        <div className="responsive-footer-padding" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20, maxWidth: 1100, margin: "0 auto" }}>
          <div>
            <div style={{ fontSize: 18, fontFamily: "'Playfair Display', serif", color: "#F9F0E1", marginBottom: 6 }}>Maveneka Sarirambi Family</div>
            <div style={{ fontSize: 13, color: "rgba(249,240,225,0.45)", letterSpacing: 1 }}>
              Originally documented by Alois Fidelis Maveneka · September 2021
            </div>
          </div>
          <div style={{ fontSize: 13, color: "rgba(249,240,225,0.4)", fontStyle: "italic" }}>
            "Maita Shava · Mhukahuru · Sarirambi"
          </div>
        </div>
      </div>

      {/* Login Modal */}
      {loginFamily && (
        <LoginModal
          family={loginFamily}
          onClose={() => setLoginFamily(null)}
          onLogin={(fam, user) => { setLoggedIn(fam); setLoggedUser(user); setLoginFamily(null); }}
        />
      )}
      <FamilyAssistantChat />
    </div>
  );
}

// ─── Chat with Mhofu — The Family Historian Chatbot ──────────────────
function FamilyAssistantChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Mauya! Welcome, dear kinsman. I am Mhofu — the digital elder of the Maveneka Archive. Sit down, let me pour you some tea, and ask me anything about our lineage. I have stories that stretch back to Buhera itself!", isUser: false }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, isTyping]);

  // ── Knowledge Base from the Maveneka Sarirambi Family PDF ──
  const knowledgeBase = [
    // GREETINGS
    { keys: ["hello","hi","hey","greet","masikati","mauya","makadii","good morning","good evening"],
      response: () => {
        const greetings = [
          "Maita Shava! Maita Mhofu Yomukono! Welcome, child of the Eland. What shall we explore today — the five branches, the great patriarch, or perhaps the story of how Chivoyo scattered the Ndebele with nothing but cactus fire? 🔥",
          "Ah, maita VaChihera! Come, come — sit by the fire. Every name in this family is a thread in a magnificent tapestry. Where shall we begin pulling?",
          "Greetings, Sarirambi! You honour me with your presence. Ask about any ancestor, any branch, any moment — I remember them all, for what is an elder without memory?"
        ];
        return greetings[Math.floor(Math.random() * greetings.length)];
      }},
    // WHO IS MHOFU / WHO ARE YOU
    { keys: ["who are you","what are you","your name","about you","mhofu meaning"],
      response: () => "Ha! They call me Mhofu — named after the Eland itself, our sacred totem animal. I am the digital keeper of the Maveneka Sarirambi family archive. Unlike those cloud-based chatbots that send your secrets to distant servers, I keep everything here, in the family kraal. No API keys, no outside eyes — just an old historian who loves going down memory lane! Now, what would you like to know?" },
    // TOTEM / MUTUPO
    { keys: ["totem","mutupo","shava","eland","chidau","mhofu yomukono","mhukahuru"],
      response: () => "Ah, now you ask about the very essence of who we are! Our mutupo is Shava — which refers to the colour of our totem animal, the Eland. Or you can say Mhofu, which is the Eland itself. Our chidau — our sub-group — is Sarirambi. A boy is addressed as 'Mhofu' or 'Mhofu Yomukono' or 'Mhukahuru'. A girl? She is 'Chihera' or 'VaChihera'. And when you want to truly honour someone, you recite the madetembo: 'Maita Shava, Mhofu yomukono, Ziwerera...' — but that, my friend, is a long and beautiful poem!" },
    // SARIRAMBI MEANING / ORIGIN
    { keys: ["sarirambi","meaning of sarirambi","vatungira","why sarirambi","origin of name","chidau meaning"],
      response: () => "Now here is a story that makes the elders chuckle! The vaera Shava people were migrating from Buhera southward. During a rest near Featherstone, some hunters killed game, threaded the meat on sticks (kutungira), and dried it on fire. But the others accused them of killing the totem animal — the Eland! The hunters protested: 'We only carried meat for our wives!' But the bigger group was not convinced. This led to a split — the hunters became the Vatungira, or Sarirambi — 'those who remained behind' (vaka sarira shure). So you see, our chidau comes from a family quarrel over barbecue! 😄" },
    // MUSEYAMWA VS SARIRAMBI
    { keys: ["museyamwa","difference between","shava museyamwa","relationship between"],
      response: () => "Excellent question — this one trips up even some family members! Shava Museyamwa was the main group that migrated from Buhera. Along the way, a smaller group broke the taboo of eating the totem animal and was cut off. That breakaway group is us — the Vatungira or Sarirambi. As Alois Ziumbwa explained in 2021: 'muintersection tiri tose as Mhofu, but mukati mecircle mune zvidau zvakasiyana' — we overlap as Mhofu, but inside, the sub-groups differ. So Museyamwa is the trunk; Sarirambi is the bold branch that grew its own way!" },
    // CHIVOYO / PATRIARCH / MAVENEKA ORIGIN
    { keys: ["chivoyo","patriarch","maveneka name","how did","origin of maveneka","munyeniwa","founder","who started"],
      response: () => "Ah, the founding legend! Munyeniwa Chivoyo came from Buhera, stopped at Nhomboka near Holy Cross Mission, then settled at Muzondo on Gokomere Farm. As a young man, he heard that Ndebele warriors (Madzviti) had raided Chief Chivi's cattle. With extraordinary courage, Chivoyo ran downhill brandishing flaming cactus branches (mukonde) in both hands — creating the illusion of an entire army! The Ndebele panicked and fled. Chief Chivi was so grateful he declared: 'Henceforth you shall be called Maveneka — nokuti akavheneka mwenje muvengi akatiza — because he lit torches and the enemy fled!' He also gave Chivoyo his daughter Maivepi as a wife. Now THAT is how you earn a surname! 🔥" },
    // MUHORORIRA / FATHER OF CHIVOYO
    { keys: ["muhororira","father of chivoyo","father of maveneka","musingadzibwi","chivoyo father"],
      response: () => "For the longest time, the father of Chivoyo was a mystery. The Gokomere Mission Records had a question mark next to 'Chivoyo' as the father — indicating doubt. But then Anthony Chidovori revealed the truth: the father's name was Muhororira! He had two sons — Chivoyo Maveneka (the elder) and Musingadzibwi (the younger). Muhororira's name is tricky to pronounce — the 'ho' is not like in 'hondo' (war) but like in 'muhoro' (salary). So like Terah was father of Abraham in the Bible, we acknowledge Muhororira but celebrate his sons as the patriarchs!" },
    // WIVES OF CHIVOYO
    { keys: ["wives of chivoyo","maivepi","kweku","mufondini","vazvhai","mucharwisa","chivoyo wives","three wives","how many wives"],
      response: () => "Chivoyo was said to have had up to 21 wives — yes, twenty-one! — according to Sr. Margareth Nhariwa. But our family traces through three: his 1st wife Maivepi (muera Ngara), given to him by Chief Chivi — she bore Gomba. His 2nd wife Kweku Mufondini bore Musvuvugwa Takawira, plus daughters Rungatai and Hwereni. His 3rd wife Mucharwisa 'VaZvihai' (muera Ngara) bore three sons: Chikanda Nhariwa, Kuitika Chivandire, and Horeka. Legend says many more wives perished in a landslide at Mount Nyanda near Masvingo — the survivors scattered to Chivi with their children." },
    // FIVE BRANCHES
    { keys: ["five branches","five sons","branches of","family branches","how many branches","family lines"],
      response: () => "The magnificent five! From Chivoyo's three wives came the five patriarchs who form our family tree: 1️⃣ GOMBA — from 1st wife Maivepi, moved to Summerton then Jaka in Chivi. 2️⃣ TAKAWIRA (Musvuvugwa Chivhundura) — from 2nd wife Kweku Mufondini, settled in Zimuto. 3️⃣ NHARIWA (Johannes Chikanda) — from 3rd wife VaZvihai, born in Muzondo. 4️⃣ CHIVANDIRE (Johannes Kuitika) — also from VaZvihai, polygamist, hunter, musician and mbira player! 5️⃣ HOREKA (Joseph) — again from VaZvihai, born in Muzondo, later went to Nhomboka. Each branch is like a mighty river with its own tributaries!" },
    // GOMBA BRANCH
    { keys: ["gomba","gomba family","gomba branch","gomba line","zvapinda","makanyorei","ungodya"],
      response: () => "The Gomba branch — our eldest line! Gomba was the only son of Chivoyo and his 1st wife Maivepi. He lived on Gokomere Farm before moving to Summerton, then to Jaka in Sese, Chivi. He had FOUR wives: Zvapinda (muera Moyo yevaRozvi) bore 5 children including Shadreck Dadhigwa and Gibson; Makanyorei bore Matanga, Joram, Dzingai and Saratiel; Ungodya bore Sarah, Maria, Imelda, Eveline and Isaac; and a 4th wife from Charumbira bore a daughter, Mai Batsirai. Altogether 14 children — 5 daughters, 9 sons! The Gomba descendants spread across Chivi — Charumbira, Zivuku, Mhandamabwe." },
    // TAKAWIRA BRANCH
    { keys: ["takawira","takawira family","takawira branch","musvuvugwa","chivhundura","chapfuta","magoroyi"],
      response: () => "Musvuvugwa Chivhundura Takawira — what a name! He was called 'Musvuvugwa' because he was bald-headed! Son of Chivoyo and Kweku Mufondini, he settled in Zimuto, Nyevera Village. He married Madziura (also called Matsinza) and had three sons: Mazai Chivhunje, Cosmas Chapfuta, and Magoroyi Tobaiwa. Cosmas Chapfuta's family is perhaps the best documented — he married Muchanyara (baptized Annamaria) and had seven children including Isaac Shumirai (born 1943), a teacher who married fellow teacher Felicitas Mhute. Jane Takawira managed her brother Douglas's enterprises — a grinding mill, a bottle store, and a shop!" },
    // NHARIWA BRANCH
    { keys: ["nhariwa","nhariwa family","nhariwa branch","chikanda","severino","teacher severino","herman","fr herman"],
      response: () => "The Nhariwa line begins with Johannes Chikanda Nhariwa (1875-1945), born in Muzondo. His first wife Zezi died young, so her niece Machedye — nicknamed 'VaChikumbo' because she walked with a limp — was brought as chimutsa mapfiwa (replacement wife). She bore Severino Taruvinga (a teacher who bought Farm 39 in Mushagashe), Edward Tazivei (who cycled daily from Muzondo to his salesman job at Tricos Stores and had his famous evening tea ritual!), and Margaret Sheneterai. Severino's son, Rev. Fr. Herman Nhariwa, was ordained Catholic priest in 1965 — one of the family's great achievements. Patrick Nhariwa was a nationalist politician buried as a Provincial War Hero!" },
    // CHIVANDIRE BRANCH
    { keys: ["chivandire","chivandire family","chivandire branch","kuitika","emilio","muzira","linus","tsvakirai","kokera","fidelis","alois"],
      response: () => "The Chivandire branch — the largest and most colourful! Kuitika Johannes Chivandire was a great hunter, fisherman, and mbira player. His two wives would dance to his music! He had two wives: Dolorosa Mamuka ('VaNdororani') bore four sons — Emilio Muzira (teacher and organist), Eric Nzombe (teacher at Mukaro), Linus Tsvakirai (the faithful mission miller — 'mugaisi'), and Peter Mhazo (carpentry teacher). His 2nd wife Anna Gumbu ('VaChikomborere' — generous with food!) bore Josephine, Fidelis Kokera, Stephen Chivurawa, and Placida. Fidelis Kokera's son, Alois Fidelis Maveneka, was the one who championed the adoption of 'Maveneka' as the universal family surname!" },
    // HOREKA BRANCH
    { keys: ["horeka","horeka family","horeka branch","chezhara","william tamirepi","celestino","goredema"],
      response: () => "Joseph Horeka was the youngest of VaZvihai's three sons. Born in Muzondo, he later moved to Nhomboka and was baptized at Holy Cross Mission in 1917. He had FOUR wives — quite the tradition in this family! His 1st wife Chemedzai bore Celestino Goredema and Michael Chezhara. His 2nd wife Maria Muchandizeza bore six children including William Tamirepi 'Chegovo'. The Horeka branch is smaller but significant — Celestino worked on Severino Nhariwa's farm, while Michael Chezhara worked for a shoe company in Gweru. Fabian Michael Chezhara (Jr) is the key informant for this branch. His grave is at the entrance to Chizhou Primary School in Nhomboka." },
    // GOKOMERE MISSION
    { keys: ["gokomere","mission","gokomere mission","cemetery","records","tombstone"],
      response: () => "Gokomere Mission — the spiritual heartland of our family! The missionaries there kept meticulous records — family cards with dates of birth, death, baptism, confirmation and marriage. These records are a treasure trove. Many of our ancestors are buried in the Gokomere Mission Cemetery (we call it 'Gok. Cem.'). The first source for this study came from reading tombstones there! Fr. Baur, the Father Superior, had a complex relationship with the families — he demanded residents sign documents acknowledging he could remove them, which led to the Nyajena exodus. But he also personally ensured elderly Chivandire and his wives received baptism instruction at home!" },
    // NYAJENA EPISODE
    { keys: ["nyajena","episode","nyajena episode","fr baur","baur","left gokomere","exodus"],
      response: () => "Ah, the Nyajena Episode — family drama at its finest! Fr. Baur, the Father Superior at Gokomere, demanded that villagers sign a document acknowledging his right to remove them from the farm if they misbehaved. Several people protested. Emilio Muzira left his teaching post and went first. Then Linus Tsvakirai left his job as miller (mugaisi). Then their father VaKuitika Chivandire followed! But here's the twist — Placida couldn't go because there was no school there, so uncle Edward Nhariwa kept her in Muzondo for her education. The conditions in Nyajena were so harsh — ten miles from the main road! — that Fr. Baur personally visited to say mass and coax Linus back. Eventually they all returned. Emilio bought a farm in Mushagashe instead!" },
    // MAVENEKA SURNAME ADOPTION
    { keys: ["surname","adoption","name change","how surname","why maveneka surname","alois fidelis","identity"],
      response: () => "This is one of my favourite stories! Young Alois Fidelis, studying at Gokomere Mission in the 1950s-60s, had only two Christian names — no African identity. In the spirit of African nationalism awakening across Rhodesia, he wanted a surname that would unite ALL the families — not just Chivandire, not just Nhariwa, but everyone. His brother Fr. Herman Nhariwa explained that all their grandfathers traced back to one man: Maveneka. So in 1963, when Alois enrolled at Chikwingwizha Seminary, he registered as 'Alois Fidelis Maveneka'. At his first mass in 1973, elder Emilio Muzira publicly endorsed it, saying: 'ndaka tora zita ndisina mvumo' — 'he took the name without authority' — but officially bestowed it upon him. Then at Zimbabwe's independence in 1980, everyone could change names for free, and many more adopted Maveneka!" },
    // CHIDOVORI / ADDENDUM
    { keys: ["chidovori","musingadzibwi","abraham","addendum","mandizvidza","11 wives","45 children"],
      response: () => "The Chidovori family — our cousins through Musingadzibwi, younger brother of Chivoyo! While Chivoyo became Maveneka, Musingadzibwi's line became the Chidovori family. His grandson Abraham Chidovori married ELEVEN wives and fathered FORTY-FIVE children — 24 female, 21 male! The family is Sarirambi but NOT Maveneka. As the author writes: 'Maveneka is Sarirambi, but not every Sarirambi is Maveneka.' Anthony Sundire Chidovori (born 1935), living at Farm 174 Mushagashe West, is the oldest living Chidovori and was the principal source for this extraordinary addendum." },
    // EMILIO MUZIRA
    { keys: ["emilio muzira","muzira family","emilio","organist","anna mujaki"],
      response: () => "Emilio Muzira (1906–1989) — what a life! Trained at Kutama Mission as a teacher, he taught at Gokomere, briefly relocated to Nyajena, then bought Farm 229 Mushagashe. Like his father Kuitika, he had musical talent — he played the organ (marimba) in church at Gokomere, and even bought himself an organ for the farm! He married Anna Mujaki and had ten children, three of whom died as babies. His son John Johannes was called 'JJ' — which, according to Ludwig Nhariwa, stood for 'Jumba Jecha' — 'Run for dear life when police come to raid bottle stores after hours!' 😂 His son Alois Emilio joined the liberation struggle in 1970 with chimurenga name 'Comrade Fortwell Mhiri' and was declared a War Hero." },
    // CASSIAN MAVENEKA
    { keys: ["cassian","cassian maveneka","chief inspector","rosemary mukaro"],
      response: () => "Cassian Maveneka (born 31 July 1939) — a man of law and order! Son of Linus Tsvakirai Chivandire and VaMahuni, Cassian married Rosemary Rosi Mukaro at Mukaro Mission on 4 May 1968. He served in the Zimbabwe Republic Police and retired with the rank of Chief Inspector. He and Rosemary had eight children, including twins Arnold Urayai and Bernard Farai (born 6 February 1978). Cassian Jr (born 1974) married Esnia Makuvaza in 2020. The Cassian household is one of the pillars of the Chivandire branch living in Muzondo Village." },
    // LINUS TSVAKIRAI
    { keys: ["linus","tsvakirai","mugaisi","miller","catharina","ticharwa","vamahuni"],
      response: () => "Linus Tsvakirai (1914–1998) — the faithful mugaisi (miller) of Gokomere Mission! He served the mission with remarkable dedication, with only a short break during the Nyajena episode. The elders called him 'VaMugaisi'. He married Catharina Ticharwa 'VaMahuni' (muera Shumba from Chirumhanzu) and had eight children — five boys and three girls. Among them: Cassian who became a Chief Inspector, Cleophas who retired as a school headmaster at Berejena Mission, Augustine who taught at Don Bosco School in Masvingo, and Monica who married Cripo Dukuche. Both VaMugaisi and VaMahuni are buried in the Gokomere Cemetery." },
    // PLACIDA
    { keys: ["placida","muchan","last surviving","vatete placida"],
      response: () => "Vatete Placida Muchanara — the living treasure of the Chivandire line! Born 8 August 1932, she is the last surviving child of VaKuitika Chivandire. She is our most vital oral historian — it was she who told the story of the Vatungira migration, the Nyajena episode, and how Fr. Baur asked HER (a primary school student!) to teach catechism to her elderly parents at home. Her parents were so enthusiastic they would call her from play to teach them! She married Paul Masocha Machingura, a fellow teacher, and they had five children. Without Placida's memories, many of these stories would have been lost forever." },
    // MADETEMBO / PRAISE POETRY
    { keys: ["madetembo","praise","poetry","formal greeting","chihera","vachihera"],
      response: () => "The madetembo are our praise poetry — the highest form of formal greeting! For men: 'Maita Shava Museyamwa, Maita Shava, Mhofu yomukono, Ziwerera, Hekanhi mutekedza, Vakatekedzana paJanga...' — it goes on beautifully, invoking the Eland, the ancestors, and the landscapes of our heritage. For women: 'Maita VaChihera Chiedza, Kuyambuka rwizi yakwira makomo...' When are these recited? At kuroora ceremonies, funerals, when giving special thanks, and at any traditional gatherings. If you want the Sarirambi version, simply substitute 'Museyamwa' with 'Sarirambi'!" },
    // LIBERATION WAR
    { keys: ["war","liberation","chimurenga","comrade","hero","struggle","fortwell"],
      response: () => "Several family members were touched by the Liberation War. Alois Emilio Muzira left Gokomere Secondary School after Form 2 in 1970 to join the struggle via Botswana and Zambia. He trained at Morogoro in Tanzania, returned in 1974 to operate in Hwange and Binga, then went to Mozambique to join ZANLA forces in 1975. His chimurenga name was 'Comrade Fortwell Mhiri'. He operated in Manicaland until demobilisation in 1980, and was declared a Liberation War Hero. Meanwhile, Patrick Nhariwa was deeply involved in nationalist politics from Highfield Township, Harare. He was buried as a Provincial War Hero at Farm 39 Mushagashe." },
    // GENERATIONS SYSTEM
    { keys: ["generation","generations","how do generations","1st generation","2nd generation","hierarchy"],
      response: () => "Let me explain our generational counting system — it is the key to navigating this family tree! A generation consists of a husband and wife, while their children belong to the NEXT generation. So: 1st Generation = Munyeniwa Chivoyo Maveneka and his wives. 2nd Generation = Their children (Gomba, Takawira, Nhariwa, Chivandire, Horeka). 3rd Generation = The grandchildren. And so it continues down to the contemporary 5th and 6th generations. Since Chivoyo and most sons were polygamists, we use 'maternal differentiation' — identifying families by who the mother was. Clever system, isn't it?" },
    // EDUCATION / TEACHERS
    { keys: ["teacher","education","kutama","school","seminary","monte cassino"],
      response: () => "Education runs deep in our veins! Men from Catholic schools went to Kutama Mission for teacher training, while women went to Monte Cassino Mission in Rusape. The title 'Teacher' was used with reverence — 'Teacher Severino' was how they addressed Severino Nhariwa. Emilio Muzira taught at Gokomere and St. Theresa. Peter Mhazo specialized in carpentry teaching. Augustine Maveneka trained at St. Anthony Mission, Zaka, and taught at Don Bosco in Masvingo. Cleophas Maveneka retired as a headmaster at Berejena Mission. Isaac Takawira was a primary teacher who married fellow teacher Felicitas Mhute. Education was the family's golden thread — it wove through every generation!" },
    // FR HERMAN
    { keys: ["fr herman","father herman","priest","ordained","catholic priest"],
      response: () => "Rev. Fr. Herman Joseph Nhariwa — a son who reached the highest calling! Born 1 September 1937, he was ordained as a Catholic priest at St. Michael's Church in Gweru on 3 August 1965. He served in pastoral work across Gweru Diocese until his untimely death on 15 December 1977. He is buried in the cemetery for priests and religious at Driefontein Mission — the only Maveneka family member not buried at the family cemetery. It was Fr. Herman who explained to young Alois that all their grandfathers traced back to one man called Maveneka — the conversation that started the surname movement! He also baptized his niece Brigite Tsitsi on 26 October 1971." },
    // HELP / WHAT CAN YOU DO
    { keys: ["help","what can","what do you know","topics","menu","options","guide"],
      response: () => "I am a walking archive, my friend! Here is what I can tell you about:\n\n🏛️ Origins — Buhera migrations, Sarirambi meaning, totem\n👤 Patriarch — Chivoyo Maveneka, the torch story\n🌳 Five Branches — Gomba, Takawira, Nhariwa, Chivandire, Horeka\n⛪ Gokomere Mission — records, cemetery, Nyajena episode\n📖 Surname adoption — how 'Maveneka' became the family name\n👨‍👩‍👧‍👦 Specific families — Emilio Muzira, Severino Nhariwa, Cassian, and more\n⚔️ Liberation War heroes\n📜 Madetembo praise poetry\n🔢 Generational system\n\nJust ask! I never tire of these stories." },
    // BOOK / AUTHOR / STUDY
    { keys: ["book","author","who wrote","study","alois fidelis maveneka","document","pdf"],
      response: () => "This archive is based on the remarkable study by Alois Fidelis Maveneka, completed on 1 September 2021. He drew from three sources: tombstones at Gokomere Mission Cemetery, the Gokomere Mission Records (family cards with dates of birth, death, baptism, confirmation and marriage), and interviews with family members. Key informants included Vatete Placida Chivandire Maveneka, Isaac Shumirai Takawira, Brigite Nhariwa, Sr. Margaret Nhariwa, Anthony Chidovori, and Peter Mandizvidza. Leonard Maveneka generously provided his vehicle for field research. As the author writes: 'This study has no conclusion — the Maveneka Sarirambi Family is a living tree. New leaves keep sprouting while old leaves fall off.'" },
    // MUZONDO VILLAGE
    { keys: ["muzondo","village","gokomere farm","where did","settlement"],
      response: () => "Muzondo Village, on Gokomere Farm — the ancestral cradle of our family! This is where Chivoyo settled after leaving Nhomboka, and where many of the five sons were born. One of Chivoyo's wives, VaZvihai, is even buried in a small cave on the northern side of Chikomo chaTsvaringe — Cassian Maveneka (Senior) showed the site to the author in February 2021, saying her bones could still be seen until recently! The Gokomere Mission Records note that Johannes Kuitika Chivandire was born 'kwaChiramba' — the village on the other side of the mountain from Muzondo." },
  ];

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = input;
    setMessages(prev => [...prev, { text: userMsg, isUser: true }]);
    setInput("");
    setIsTyping(true);

    // Simulate thinking delay (800-1800ms for realism)
    const delay = 800 + Math.random() * 1000;
    setTimeout(() => {
      const q = userMsg.toLowerCase();
      let bestMatch = null;
      let bestScore = 0;

      // Search Knowledge Base (totems, history, etc.)
      for (const entry of knowledgeBase) {
        let score = 0;
        for (const key of entry.keys) {
          if (q.includes(key)) {
            score += key.length;
          }
        }
        if (score > bestScore) {
          bestScore = score;
          bestMatch = entry;
        }
      }

      let botMsg;

      // 1. Check Family Data Registry first for specific names (e.g. "Who is John")
      let personFound = null;
      for (const person of familyDataRegistry) {
        if (q.includes(person.name.toLowerCase()) || (person.name.toLowerCase().includes(q.replace("who is ", "").trim()) && q.replace("who is ", "").trim().length > 3)) {
          personFound = person;
          break;
        }
      }

      if (personFound) {
        botMsg = `Ah, you ask of ${personFound.name}! They belong to the ${personFound.branch} branch. ${personFound.details}`;
      } else if (bestMatch && bestScore > 0) {
        botMsg = typeof bestMatch.response === "function" ? bestMatch.response() : bestMatch.response;
      } else {
        // Fallback with witty historian personality
        const fallbacks = [
          `Hmm, "${userMsg}" — now that is a question that would require me to consult scrolls I have not yet digitised! But I CAN tell you about our patriarch Chivoyo Maveneka, the five family branches (Gomba, Takawira, Nhariwa, Chivandire, Horeka), our Shava Mhofu totem, or even the dramatic Nyajena exodus. Which tale shall I spin for you?`,
          `Ah, you test the limits of this old historian's memory! While I ponder that, may I interest you in the story of how Chivoyo scattered Ndebele raiders with nothing but burning cactus? Or perhaps the tale of Abraham Chidovori and his eleven wives? The archive is deep — just give me a topic!`,
          `That is a thread I have yet to follow in our family tapestry. But do not despair — ask me about the Maveneka origins, any of the five family branches, the Gokomere Mission records, the liberation war heroes, or even the madetembo praise poetry. I assure you, I have stories for days!`
        ];
        botMsg = fallbacks[Math.floor(Math.random() * fallbacks.length)];
      }

      setMessages(prev => [...prev, { text: botMsg, isUser: false }]);
      setIsTyping(false);
    }, delay);
  };

  return (
    <div style={{ position: "fixed", bottom: 24, right: 24, zIndex: 5000, fontFamily: "inherit" }}>
      {/* Floating Button - "Chat with Mhofu" */}
      {!isOpen && (
        <div 
          onClick={() => setIsOpen(true)}
          style={{
            position: "relative", cursor: "pointer",
            animation: "floatingIcon 4s ease-in-out infinite",
            transition: "all 0.4s cubic-bezier(0.23,1,0.32,1)"
          }}
          onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.1)"; }}
          onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)"; }}
        >
          {/* Label */}
          <div style={{
            position: "absolute", right: 70, top: "50%", transform: "translateY(-50%)",
            background: "rgba(44,24,16,0.9)", color: "#C9882E", padding: "6px 14px",
            borderRadius: 20, fontSize: 10, fontWeight: 700, letterSpacing: 2,
            textTransform: "uppercase", border: "1px solid #C9882E",
            boxShadow: "0 4px 15px rgba(0,0,0,0.3)", pointerEvents: "none",
            whiteSpace: "nowrap"
          }}>
            Chat with Mhofu
          </div>

          {/* Icon Badge */}
          <div style={{
            width: 64, height: 64, borderRadius: "50%",
            background: "linear-gradient(135deg, #2C1810 0%, #43281C 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 15px 35px rgba(0,0,0,0.4), inset 0 0 15px rgba(201,136,46,0.2)",
            border: "2px solid #C9882E", overflow: "hidden", position: "relative"
          }}>
            {/* Inner Ring */}
            <div style={{
              position: "absolute", inset: 3, borderRadius: "50%",
              border: "1px dashed rgba(201,136,46,0.5)",
              animation: "shimmer 10s linear infinite"
            }} />
            
            {/* SVG Eland Mini */}
            <svg width="32" height="32" viewBox="0 0 420 360" fill="none">
              <path d="M175 88 Q178 60 185 35 Q187 28 190 30 Q192 38 188 62 Q184 78 180 90 Z" fill="#C9882E" />
              <path d="M183 85 Q190 58 200 35 Q203 28 206 32 Q206 40 200 64 Q194 80 187 88 Z" fill="#C9882E" />
              <ellipse cx="172" cy="108" rx="28" ry="22" fill="#C9882E" />
              <circle cx="162" cy="102" r="4" fill="#2C1810" />
            </svg>
          </div>
          
          {/* Pulsing Glint */}
          <div style={{
            position: "absolute", inset: -5, borderRadius: "50%",
            border: "1px solid rgba(201,136,46,0.4)",
            animation: "pulseRing 2s ease-in-out infinite"
          }} />
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          width: 380, height: 520, background: "#F9F0E1", borderRadius: 12,
          display: "flex", flexDirection: "column", overflow: "hidden",
          boxShadow: "0 20px 50px rgba(0,0,0,0.4)", border: "1px solid #DDD0B8",
          animation: "fadeInUp 0.3s ease-out"
        }}>
          {/* Header */}
          <div style={{ background: "#2C1810", padding: "14px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4CAF50", animation: "pulseRing 2s infinite" }} />
              <div>
                <span style={{ color: "#F9F0E1", fontWeight: 700, fontSize: 13, letterSpacing: 1, display: "block" }}>CHAT WITH MHOFU</span>
                <span style={{ color: "#C9882E", fontSize: 10, letterSpacing: 0.5 }}>Family Historian · Always Online</span>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} style={{ background: "transparent", border: "none", color: "rgba(249,240,225,0.5)", cursor: "pointer", fontSize: 20, transition: "color 0.2s" }}
              onMouseEnter={e => e.target.style.color = "#F9F0E1"} onMouseLeave={e => e.target.style.color = "rgba(249,240,225,0.5)"}>×</button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} style={{ flex: 1, padding: 16, overflowY: "auto", display: "flex", flexDirection: "column", gap: 10, background: "#F5EDD8" }}>
            {messages.map((m, i) => (
              <div key={i} style={{ 
                alignSelf: m.isUser ? "flex-end" : "flex-start",
                maxWidth: "88%", padding: "10px 14px", borderRadius: m.isUser ? "12px 12px 2px 12px" : "12px 12px 12px 2px",
                background: m.isUser ? "linear-gradient(135deg, #C9882E, #A06B1F)" : "#fff",
                color: m.isUser ? "#fff" : "#2C1810",
                fontSize: 13, lineHeight: 1.6, whiteSpace: "pre-line",
                boxShadow: m.isUser ? "0 3px 8px rgba(201,136,46,0.3)" : "0 2px 4px rgba(0,0,0,0.05)",
                border: m.isUser ? "none" : "1px solid #DDD0B8"
              }}>
                {m.text}
              </div>
            ))}
            {isTyping && (
              <div style={{ alignSelf: "flex-start", fontSize: 12, color: "#8B3A2A", fontStyle: "italic", marginLeft: 4, display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ display: "inline-flex", gap: 3 }}>
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#C9882E", animation: "pulseRing 1s 0s infinite" }} />
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#C9882E", animation: "pulseRing 1s 0.2s infinite" }} />
                  <span style={{ width: 5, height: 5, borderRadius: "50%", background: "#C9882E", animation: "pulseRing 1s 0.4s infinite" }} />
                </span>
                Mhofu is consulting the scrolls...
              </div>
            )}
          </div>

          {/* Quick Topics */}
          {messages.length <= 2 && (
            <div style={{ padding: "8px 16px", background: "#EDE5D0", display: "flex", gap: 6, flexWrap: "wrap", borderTop: "1px solid #DDD0B8" }}>
              {["🔥 Maveneka Origin","🌳 Five Branches","📜 Totem","⛪ Gokomere","❓ Help"].map(topic => (
                <button key={topic} onClick={() => { setInput(topic.replace(/^[^\s]+\s/,"")); setTimeout(() => { const btn = document.querySelector('[data-send-btn]'); if(btn) btn.click(); },50); }}
                  style={{ background: "#fff", border: "1px solid #DDD0B8", borderRadius: 16, padding: "4px 10px", fontSize: 11, color: "#2C1810", cursor: "pointer", transition: "all 0.2s" }}
                  onMouseEnter={e => { e.target.style.background = "#C9882E"; e.target.style.color = "#fff"; }}
                  onMouseLeave={e => { e.target.style.background = "#fff"; e.target.style.color = "#2C1810"; }}>
                  {topic}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{ padding: 12, background: "#fff", borderTop: "1px solid #DDD0B8", display: "flex", gap: 8 }}>
            <input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about family history..."
              style={{ flex: 1, border: "1px solid #DDD0B8", padding: "10px 14px", borderRadius: 8, outline: "none", fontSize: 13, background: "#FAFAF5", color: "#2C1810", transition: "border-color 0.2s" }}
              onFocus={e => e.target.style.borderColor = "#C9882E"}
              onBlur={e => e.target.style.borderColor = "#DDD0B8"}
            />
            <button 
              data-send-btn
              onClick={handleSend}
              style={{ background: "linear-gradient(135deg, #2C1810, #43281C)", color: "#C9882E", border: "none", padding: "10px 16px", borderRadius: 8, cursor: "pointer", fontWeight: 700, fontSize: 12, letterSpacing: 1, transition: "all 0.2s" }}
              onMouseEnter={e => { e.target.style.background = "#C9882E"; e.target.style.color = "#fff"; }}
              onMouseLeave={e => { e.target.style.background = "linear-gradient(135deg, #2C1810, #43281C)"; e.target.style.color = "#C9882E"; }}>
              SEND
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
