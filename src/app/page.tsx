"use client";
import { useEffect, useRef, useState } from "react";


const services = [
  "Web Development", "UI/UX Design", "Brand Identity",
  "Mobile Apps", "SEO Strategy", "Digital Marketing", "Product Design", "Client Growth",
];

const stats = [
  { value: "120+", label: "Projects Delivered" },
  { value: "98%",  label: "Client Satisfaction" },
  { value: "4 yrs", label: "Industry Experience" },
];

export default function HeroSection() {
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      setMousePos({
        x: ((e.clientX - rect.left) / rect.width - 0.5) * 16,
        y: ((e.clientY - rect.top) / rect.height - 0.5) * 16,
      });
    };
    const el = heroRef.current;
    el?.addEventListener("mousemove", handleMouse);
    return () => el?.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <div
      ref={heroRef}
      style={{
        minHeight: "100vh",
        background: "#F7F7F4",
        fontFamily: "'Inter', sans-serif",
        overflow: "hidden",
        position: "relative",
        display: "flex",
        flexDirection: "column",
      }}
    >
     
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "linear-gradient(#E4E4DF 1px, transparent 1px), linear-gradient(90deg, #E4E4DF 1px, transparent 1px)",
        backgroundSize: "64px 64px", opacity: 0.55, pointerEvents: "none",
      }} />

      
      <div style={{
        position: "absolute", top: "-100px", right: "-60px",
        width: "560px", height: "560px",
        background: "radial-gradient(circle, rgba(79,70,229,0.13) 0%, transparent 68%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      
      <div style={{
        position: "absolute", bottom: "40px", left: "-80px",
        width: "400px", height: "400px",
        background: "radial-gradient(circle, rgba(99,102,241,0.07) 0%, transparent 70%)",
        borderRadius: "50%", pointerEvents: "none",
      }} />

      
      <div className="hero-inner">

      
        <div className="hero-left">

          
          <div style={{
            display: "inline-flex", alignItems: "center", gap: "8px",
            background: "rgba(79,70,229,0.07)",
            border: "1px solid rgba(79,70,229,0.18)",
            borderRadius: "50px", padding: "6px 18px", marginBottom: "36px",
          }}>
            <span style={{
              width: "7px", height: "7px", borderRadius: "50%",
              background: "#4F46E5", display: "inline-block",
              animation: "pulse 2s infinite",
            }} />
            <span style={{ fontSize: "13px", color: "#4F46E5", fontWeight: 600, letterSpacing: "0.2px" }}>
              Now taking new clients
            </span>
          </div>

          
          <div style={{ marginBottom: "28px" }}>
            <div style={{
              fontSize: "clamp(12px, 1.1vw, 15px)",
              fontWeight: 800,
              letterSpacing: "10px",
              textTransform: "uppercase",
              color: "#9CA3AF",
              marginBottom: "2px",
            }}>SUPER</div>

            <div style={{
              fontSize: "clamp(46px, 5.8vw, 82px)",
              fontWeight: 900,
              color: "#111111",
              lineHeight: 0.95,
              letterSpacing: "-4px",
              marginBottom: "4px",
            }}>Software</div>

            <div style={{
              fontSize: "clamp(44px, 5.6vw, 80px)",
              fontWeight: 900,
              lineHeight: 1,
              letterSpacing: "-3px",
              WebkitTextStroke: "2.5px #4F46E5",
              color: "transparent",
              display: "flex",
              alignItems: "center",
              gap: "12px",
            }}>
              Agency
              <span style={{
                display: "inline-block",
                width: "clamp(10px, 1.2vw, 16px)",
                height: "clamp(10px, 1.2vw, 16px)",
                borderRadius: "50%",
                background: "#4F46E5",
                flexShrink: 0,
                marginBottom: "-4px",
              }} />
            </div>
          </div>

        
          <p className="hero-sub">
            A creative team turning complex problems into clean, performant digital products — from brand strategy to full launch.
          </p>

          
          <div className="hero-ctas">
            <button className="btn-primary"
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 36px rgba(79,70,229,0.38)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = "0 4px 22px rgba(79,70,229,0.32)"; }}
            >
              Start a Project
            </button>
            <button className="btn-secondary"
              onMouseEnter={e => { e.currentTarget.style.borderColor = "#111"; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "#D1D5DB"; }}
            >
              View Our Work
            </button>
          </div>

        
          <div className="hero-stats">
            {stats.map((s, i) => (
              <div key={i} className="stat-item">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

       
        <div className="hero-right">
          <div
            style={{
              transform: `rotateX(${-mousePos.y * 0.2}deg) rotateY(${mousePos.x * 0.2}deg)`,
              transition: "transform 0.15s ease-out",
            }}
          >
            <div className="logo-card">
              <img
                src="/images/logo.jpeg"
                alt="Agency Logo"
                style={{
                  width: "100%", height: "100%",
                  objectFit: "contain", padding: "32px",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      
      <div style={{
        position: "relative", zIndex: 5, marginTop: "auto",
        borderTop: "1px solid rgba(0,0,0,0.07)",
        background: "rgba(255,255,255,0.55)",
        padding: "15px 0", overflow: "hidden",
      }}>
        <div style={{
          display: "flex", animation: "marquee 24s linear infinite",
          width: "max-content",
        }}>
          {[...services, ...services].map((s, i) => (
            <span key={i} style={{
              display: "inline-flex", alignItems: "center",
              fontSize: "12px", fontWeight: 700, color: "#9CA3AF",
              textTransform: "uppercase", letterSpacing: "1.8px",
              padding: "0 30px", whiteSpace: "nowrap",
            }}>
              {s}
              <span style={{
                display: "inline-block", width: "4px", height: "4px",
                borderRadius: "50%", background: "#4F46E5", marginLeft: "30px",
              }} />
            </span>
          ))}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes pulse   { 0%,100% { opacity:1; } 50% { opacity:0.35; } }
        * { box-sizing: border-box; }
        body { margin: 0; }

        .hero-inner {
          position: relative; z-index: 5;
          display: flex; flex: 1;
          padding: 72px 64px 32px;
          gap: 56px; align-items: center;
        }
        .hero-left  { flex: 0 0 52%; }
        .hero-right { flex: 1; perspective: 1000px; }

        .hero-h1 {
          font-size: clamp(44px, 5vw, 76px);
          font-weight: 800; color: #111111;
          line-height: 1.05; letter-spacing: -3px;
          margin: 0 0 28px;
        }
        .hero-sub {
          font-size: 17px; color: #6B7280;
          line-height: 1.75; max-width: 460px;
          margin: 0 0 44px; font-weight: 400;
        }

        .hero-ctas { display: flex; gap: 14px; align-items: center; margin-bottom: 56px; flex-wrap: wrap; }
        .btn-primary {
          background: #4F46E5; color: #fff; border: none;
          padding: 15px 36px; border-radius: 50px;
          font-size: 15px; font-weight: 600; cursor: pointer;
          box-shadow: 0 4px 22px rgba(79,70,229,0.32);
          transition: transform 0.2s, box-shadow 0.2s;
          font-family: 'Inter', sans-serif;
        }
        .btn-secondary {
          background: transparent; color: #111;
          border: 1.5px solid #D1D5DB;
          padding: 15px 32px; border-radius: 50px;
          font-size: 15px; font-weight: 600; cursor: pointer;
          transition: border-color 0.2s;
          font-family: 'Inter', sans-serif;
        }

        .hero-stats { display: flex; gap: 44px; flex-wrap: wrap; }
        .stat-value { font-size: 28px; font-weight: 800; color: #111; letter-spacing: -1.5px; line-height: 1; }
        .stat-label { font-size: 13px; color: #9CA3AF; margin-top: 5px; font-weight: 500; }

        .logo-card {
          position: relative;
          width: 100%;
          aspect-ratio: 4/3;
          border-radius: 28px;
          background: #ffffff;
          box-shadow:
            0 2px 8px rgba(0,0,0,0.04),
            0 24px 64px rgba(79,70,229,0.10);
          overflow: hidden;
        }

        
        @media (max-width: 1024px) {
          .hero-inner { padding: 60px 40px 28px; gap: 40px; }
          .hero-h1 { font-size: clamp(38px, 4.5vw, 60px); letter-spacing: -2.5px; }
        }

        
        @media (max-width: 768px) {
          .hero-inner {
            flex-direction: column;
            padding: 48px 24px 24px;
            gap: 36px; align-items: stretch;
          }
          .hero-left  { flex: none; }
          .hero-right { flex: none; }
          .hero-h1 { font-size: clamp(36px, 9vw, 52px); letter-spacing: -2px; margin-bottom: 20px; }
          .hero-sub { font-size: 15px; margin-bottom: 32px; max-width: 100%; }
          .hero-ctas { margin-bottom: 36px; }
          .btn-primary, .btn-secondary { padding: 13px 26px; font-size: 14px; }
          .hero-stats { gap: 28px; }
          .stat-value { font-size: 24px; }
          .logo-card { aspect-ratio: 3/2; }
        }

        
        @media (max-width: 480px) {
          .hero-inner { padding: 36px 20px 20px; gap: 28px; }
          .hero-h1 { font-size: clamp(32px, 10vw, 44px); letter-spacing: -1.5px; }
          .hero-sub { font-size: 14px; }
          .hero-ctas { flex-direction: column; align-items: stretch; }
          .btn-primary, .btn-secondary { text-align: center; padding: 14px; width: 100%; }
          .hero-stats { gap: 20px; }
          .stat-value { font-size: 22px; }
          .logo-card { aspect-ratio: 5/3; }
        }
      `}</style>
    </div>
  );
}