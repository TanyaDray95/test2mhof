import { useState } from "react";
import { familyTreeData } from "../data/familyTree";

export default function AnimatedFamilyTree() {
  const [activeBranch, setActiveBranch] = useState(null);

  return (
    <div style={{ background: "#2B1912", padding: "100px 20px", color: "#F5EDD8", textAlign: "center", fontFamily: "'Crimson Text', Georgia, serif" }}>
      <div style={{ fontSize: 13, letterSpacing: 4, color: "#D4A84B", textTransform: "uppercase", marginBottom: 24, animation: "fadeIn 1s" }}>{familyTreeData.title}</div>
      <h2 style={{ fontSize: "clamp(40px, 5vw, 64px)", fontFamily: "'Playfair Display', serif", fontStyle: "italic", margin: "0 0 20px 0", fontWeight: 400, animation: "fadeInUp 1s 0.2s both" }}>{familyTreeData.name}</h2>
      <p style={{ maxWidth: 700, margin: "0 auto 60px", fontSize: 18, color: "rgba(245,237,216,0.8)", lineHeight: 1.6, animation: "fadeInUp 1s 0.4s both" }}>{familyTreeData.description}</p>

      {/* Root Node Container */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", animation: "fadeInUp 1s 0.6s both" }}>
        <button style={{ 
          background: "#C9882E", color: "#1A0A04", padding: "16px 36px", 
          borderRadius: 4, border: "none", fontSize: 16, fontWeight: 700, 
          fontFamily: "Georgia", cursor: "pointer", transition: "transform 0.3s",
          boxShadow: "0 4px 14px rgba(0,0,0,0.3)"
        }} 
            onMouseEnter={e => e.target.style.transform = "scale(1.05)"}
            onMouseLeave={e => e.target.style.transform = "scale(1)"}
        >
          Chivoyo Maveneka
        </button>
        {/* Vertical Line from Root */}
        <div style={{ width: 2, height: 60, background: "#C9882E", margin: "0 auto", animation: "growDown 1.2s 1s both", transformOrigin: "top" }} />
      </div>

      {/* Branches Container */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", position: "relative", maxWidth: 1000, margin: "0 auto" }}>
        {/* Horizontal Connecting Bar */}
        <div style={{ position: "absolute", top: 0, left: "10%", right: "10%", height: 2, background: "#C9882E", animation: "growRight 1.5s 1.5s both", transformOrigin: "center" }} />
        
        {familyTreeData.children.map((branch, i) => (
          <div key={branch.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", flex: "1 1 140px", position: "relative", padding: "0 10px", animation: `fadeInUp 1s ${2 + i * 0.2}s both` }}>
             {/* Vertical Line per Branch */}
             <div style={{ width: 2, height: 40, background: "#C9882E" }} />
             
             {/* Branch Node */}
             <button 
                onClick={() => setActiveBranch(activeBranch === branch.name ? null : branch.name)}
                style={{ 
                  background: "#2B1912", border: "1px solid rgba(201,136,46,0.5)", 
                  color: "#F5EDD8", padding: "16px 24px", borderRadius: 4, 
                  cursor: "pointer", transition: "all 0.3s", width: "100%",
                  boxShadow: activeBranch === branch.name ? "0 0 15px rgba(201,136,46,0.4)" : "0 4px 10px rgba(0,0,0,0.2)",
                  borderColor: activeBranch === branch.name ? "#C9882E" : "rgba(201,136,46,0.3)",
                  fontFamily: "Georgia", fontSize: 15
                }}
                onMouseEnter={e => e.target.style.background = "rgba(201,136,46,0.15)"}
                onMouseLeave={e => e.target.style.background = "#2B1912"}
              >
               {branch.name}
             </button>
             
             {/* Dropdown Meta Data */}
             {activeBranch === branch.name && (
               <div style={{ marginTop: 20, padding: 18, border: "1px dashed rgba(201,136,46,0.5)", borderRadius: 4, width: "100%", textAlign: "left", animation: "fadeIn 0.5s", background: "rgba(0,0,0,0.2)" }}>
                 <p style={{ margin: "0 0 16px 0", fontSize: 15, color: "#D4A84B", lineHeight: 1.5 }}>{branch.description}</p>
                 {branch.children.map(child => (
                   <div key={child.name} style={{ margin: "10px 0", padding: "10px 0", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
                     <strong style={{ display: "block", fontSize: 16, color: "#fff", marginBottom: 4 }}>{child.name}</strong>
                     <span style={{ fontSize: 14, color: "rgba(255,255,255,0.7)", lineHeight: 1.4, display: "block" }}>{child.description}</span>
                   </div>
                 ))}
               </div>
             )}
          </div>
        ))}
      </div>
      
      <style>{`
        @keyframes growDown { 
          0% { transform: scaleY(0); opacity: 0; } 
          100% { transform: scaleY(1); opacity: 1;} 
        }
        @keyframes growRight { 
          0% { transform: scaleX(0); opacity: 0; } 
          100% { transform: scaleX(1); opacity: 1;} 
        }
        @keyframes fadeInUp {
          0% { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes fadeIn {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
      `}</style>
    </div>
  )
}
