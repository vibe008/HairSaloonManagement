import React, { useState, useRef } from "react";
import { useReveal } from "../hooks";

const transformations = [
  { title: "Modern Fade", tall: true },
  { title: "Classic Pompadour", tall: false },
  { title: "Beard Sculpt", tall: false },
  { title: "Textured Crop", tall: true },
  { title: "Color Refresh", tall: false },
  { title: "Executive Cut", tall: true },
  { title: "Curly Revive", tall: false },
  { title: "Undercut Edge", tall: false },
  { title: "Silver Fox Grey", tall: true },
  { title: "Bridal Groom", tall: false },
  { title: "Skin Fade", tall: true },
  { title: "Long Layers", tall: false },
];

function CompareCard({ item, i }) {
  const ref = useReveal();
  const [pos, setPos] = useState(50);
  const containerRef = useRef(null);
  const dragging = useRef(false);

  const update = (clientX) => {
    const rect = containerRef.current.getBoundingClientRect();
    let pct = ((clientX - rect.left) / rect.width) * 100;
    setPos(Math.max(0, Math.min(100, pct)));
  };

  return (
    <div
      ref={ref}
      className="reveal"
      style={{
        gridRowEnd: item.tall ? "span 2" : "span 1",
        transitionDelay: `${(i % 6) * 0.06}s`,
      }}
    >
      <div
        ref={containerRef}
        className="glass lift"
        onMouseDown={(e) => {
          dragging.current = true;
          update(e.clientX);
        }}
        onMouseMove={(e) => dragging.current && update(e.clientX)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onTouchMove={(e) => update(e.touches[0].clientX)}
        style={{
          position: "relative",
          borderRadius: "var(--radius-md)",
          overflow: "hidden",
          height: item.tall ? "420px" : "200px",
          cursor: "ew-resize",
        }}
      >
        {/* After */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(150deg, #3a2f18, #181410)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontSize: "0.7rem",
              position: "absolute",
              top: 12,
              right: 12,
              color: "var(--color-gold-bright)",
              letterSpacing: "0.18em",
            }}
          >
            AFTER
          </span>
        </div>
        {/* Before */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `inset(0 ${100 - pos}% 0 0)`,
            background: "linear-gradient(150deg, #2b2b2b, #0c0c0c)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              fontSize: "0.7rem",
              position: "absolute",
              top: 12,
              left: 12,
              color: "var(--color-text-muted)",
              letterSpacing: "0.18em",
            }}
          >
            BEFORE
          </span>
        </div>
        {/* Handle */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${pos}%`,
            width: 2,
            background: "var(--color-gold)",
            boxShadow: "0 0 14px rgba(212,175,55,0.7)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%,-50%)",
              width: 32,
              height: 32,
              borderRadius: "50%",
              background: "var(--color-gold)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.8rem",
              color: "#1a1500",
            }}
          >
            ⇆
          </div>
        </div>
        {/* Caption overlay - reveal on hover */}
        <div
          className="ba-caption"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 0,
            padding: "1rem",
            background: "linear-gradient(to top, rgba(0,0,0,0.6), transparent)",
            transform: "translateY(100%)",
            transition: "transform 0.4s var(--ease-out-expo)",
          }}
        >
          <h4 style={{ color: "var(--color-cream)", fontSize: "0.95rem" }}>
            {item.title}
          </h4>
        </div>
      </div>
      <style>{`
        .glass:hover .ba-caption { transform: translateY(0); }
      `}</style>
    </div>
  );
}

export default function Transformations() {
  const headRef = useReveal();
  return (
    <section className="section">
      <div className="container">
        <div
          ref={headRef}
          className="reveal text-center mx-auto"
          style={{ maxWidth: "680px" }}
        >
          <div className="eyebrow" style={{ justifyContent: "center" }}>
            Real Results
          </div>
          <h2 className="section-title">
            Before &amp; After{" "}
            <span className="gold-text">Transformations</span>
          </h2>
          <p className="section-sub mx-auto">
            Drag each slider to reveal the transformation — a small sample of
            work we're proud of.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
            gridAutoRows: "200px",
            gap: "1.2rem",
            marginTop: "3rem",
          }}
        >
          {transformations.map((t, i) => (
            <CompareCard key={t.title} item={t} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
