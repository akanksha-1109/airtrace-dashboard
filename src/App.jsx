/**
 * AirTrace Lite — Futuristic 3D Motion Tracking Dashboard
 * Tech: React + Tailwind + Three.js (CDN) + Recharts
 * Theme: Cyberpunk dark, neon blue/purple, glassmorphism
 */

import { useState, useEffect, useRef, useCallback } from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from "recharts";

// ─── CONSTANTS ─────────────────────────────────────────────────────────────────
const NEON_BLUE   = "#00F5FF";
const NEON_PURPLE = "#9D00FF";
const BG_DARK     = "#0D0D0D";

const NAV_ITEMS = [
  { id: "dashboard",   label: "Dashboard",     icon: IconGrid       },
  { id: "tracking",    label: "Live Tracking",  icon: IconTarget     },
  { id: "analytics",   label: "Analytics",      icon: IconChart      },
  { id: "calibration", label: "Calibration",    icon: IconSliders    },
  { id: "settings",    label: "Settings",       icon: IconSettings   },
];

const GESTURES = ["Swipe Left", "Swipe Right", "Tap", "Double Tap", "Circle", "Pinch", "Flick Up"];

// ─── ICON COMPONENTS ───────────────────────────────────────────────────────────
function IconGrid({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  );
}
function IconTarget({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><line x1="12" y1="3" x2="12" y2="5"/>
      <line x1="12" y1="19" x2="12" y2="21"/><line x1="3" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="21" y2="12"/>
    </svg>
  );
}
function IconChart({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <polyline points="22,12 18,12 15,21 9,3 6,12 2,12"/>
    </svg>
  );
}
function IconSliders({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/>
      <circle cx="8" cy="6" r="2" fill={color}/><circle cx="16" cy="12" r="2" fill={color}/><circle cx="10" cy="18" r="2" fill={color}/>
    </svg>
  );
}
function IconSettings({ size = 20, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
    </svg>
  );
}
function IconWifi({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/>
      <path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill={color}/>
    </svg>
  );
}
function IconBattery({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <rect x="1" y="6" width="18" height="12" rx="2"/><line x1="23" y1="13" x2="23" y2="11"/><line x1="5" y1="10" x2="5" y2="14" stroke="#4ade80" strokeWidth="2.5"/>
      <line x1="8" y1="10" x2="8" y2="14" stroke="#4ade80" strokeWidth="2.5"/>
    </svg>
  );
}
function IconCpu({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round">
      <rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/>
      <line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/>
      <line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/>
      <line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/>
      <line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/>
    </svg>
  );
}

// ─── UTILITIES ─────────────────────────────────────────────────────────────────
const rand = (min, max, decimals = 2) =>
  parseFloat((Math.random() * (max - min) + min).toFixed(decimals));

const generateSensorData = () => ({
  accel: { x: rand(-2, 2), y: rand(-2, 2), z: rand(8, 10) },
  gyro:  { x: rand(-5, 5), y: rand(-5, 5), z: rand(-5, 5) },
});

const generateMotionPoint = (t) => ({
  time: t,
  x: Math.sin(t * 0.4) * 2 + rand(-0.3, 0.3),
  y: Math.cos(t * 0.3) * 1.5 + rand(-0.3, 0.3),
  z: Math.sin(t * 0.2) * 1.2 + rand(-0.3, 0.3),
});

// ─── GLOBAL STYLES ─────────────────────────────────────────────────────────────
const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Share+Tech+Mono&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    :root {
      --neon-blue: #00F5FF;
      --neon-purple: #9D00FF;
      --neon-green: #00FF88;
      --bg: #0D0D0D;
      --bg2: #111318;
      --bg3: #161b22;
      --glass: rgba(0, 245, 255, 0.03);
      --glass-border: rgba(0, 245, 255, 0.12);
      --text: #e2e8f0;
      --text-dim: #64748b;
    }

    html, body, #root { height: 100%; background: var(--bg); color: var(--text); }

    body {
      font-family: 'Rajdhani', sans-serif;
      overflow: hidden;
    }

    .mono { font-family: 'Share Tech Mono', monospace; }

    /* Scrollbars */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: rgba(0,245,255,0.2); border-radius: 2px; }

    /* Glass card */
    .glass-card {
      background: rgba(13, 13, 19, 0.7);
      border: 1px solid var(--glass-border);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-radius: 12px;
      position: relative;
      overflow: hidden;
      transition: border-color 0.3s, box-shadow 0.3s, transform 0.3s;
    }
    .glass-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(0,245,255,0.04) 0%, transparent 60%);
      pointer-events: none;
    }
    .glass-card:hover {
      border-color: rgba(0,245,255,0.3);
      box-shadow: 0 0 20px rgba(0,245,255,0.06), 0 0 40px rgba(0,245,255,0.03);
      transform: translateY(-1px);
    }

    /* Neon glow text */
    .neon-text {
      color: var(--neon-blue);
      text-shadow: 0 0 8px rgba(0,245,255,0.7), 0 0 20px rgba(0,245,255,0.3);
    }
    .neon-purple-text {
      color: var(--neon-purple);
      text-shadow: 0 0 8px rgba(157,0,255,0.7), 0 0 20px rgba(157,0,255,0.3);
    }

    /* Neon button */
    .btn-neon {
      background: transparent;
      border: 1px solid var(--neon-blue);
      color: var(--neon-blue);
      padding: 10px 24px;
      border-radius: 6px;
      font-family: 'Rajdhani', sans-serif;
      font-weight: 600;
      font-size: 14px;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      cursor: pointer;
      transition: all 0.25s;
      position: relative;
      overflow: hidden;
    }
    .btn-neon::before {
      content: '';
      position: absolute;
      inset: 0;
      background: rgba(0,245,255,0.08);
      opacity: 0;
      transition: opacity 0.2s;
    }
    .btn-neon:hover::before { opacity: 1; }
    .btn-neon:hover {
      box-shadow: 0 0 16px rgba(0,245,255,0.4), 0 0 40px rgba(0,245,255,0.15);
      text-shadow: 0 0 8px rgba(0,245,255,0.8);
    }
    .btn-neon:active { transform: scale(0.97); }

    .btn-purple {
      border-color: var(--neon-purple);
      color: var(--neon-purple);
    }
    .btn-purple::before { background: rgba(157,0,255,0.08); }
    .btn-purple:hover {
      box-shadow: 0 0 16px rgba(157,0,255,0.4), 0 0 40px rgba(157,0,255,0.15);
      text-shadow: 0 0 8px rgba(157,0,255,0.8);
    }

    /* Scanline overlay */
    .scanline {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 9999;
      background: repeating-linear-gradient(
        0deg,
        transparent,
        transparent 2px,
        rgba(0,0,0,0.03) 2px,
        rgba(0,0,0,0.03) 4px
      );
    }

    /* Grid background */
    .grid-bg {
      position: fixed;
      inset: 0;
      pointer-events: none;
      z-index: 0;
      background-image:
        linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px);
      background-size: 40px 40px;
    }

    /* Pulse dot */
    @keyframes pulse-dot {
      0%, 100% { opacity: 1; box-shadow: 0 0 0 0 rgba(74,222,128,0.5); }
      50% { opacity: 0.7; box-shadow: 0 0 0 6px rgba(74,222,128,0); }
    }
    .pulse-dot { animation: pulse-dot 2s infinite; }

    /* Nav item */
    .nav-item {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 16px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.2s;
      color: var(--text-dim);
      font-size: 14px;
      font-weight: 500;
      letter-spacing: 0.5px;
      border: 1px solid transparent;
      text-transform: uppercase;
    }
    .nav-item:hover {
      color: var(--neon-blue);
      background: rgba(0,245,255,0.05);
      border-color: rgba(0,245,255,0.15);
    }
    .nav-item.active {
      color: var(--neon-blue);
      background: rgba(0,245,255,0.08);
      border-color: rgba(0,245,255,0.25);
      box-shadow: 0 0 12px rgba(0,245,255,0.1);
    }

    /* Progress bar */
    .progress-track {
      background: rgba(255,255,255,0.06);
      border-radius: 4px;
      height: 6px;
      overflow: hidden;
    }
    .progress-fill {
      height: 100%;
      border-radius: 4px;
      transition: width 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }

    /* Value flash animation */
    @keyframes value-flash {
      0% { color: var(--neon-blue); text-shadow: 0 0 12px rgba(0,245,255,0.9); }
      100% { color: inherit; text-shadow: none; }
    }
    .value-update { animation: value-flash 0.5s ease-out; }

    /* Gesture badge */
    @keyframes gesture-in {
      from { opacity: 0; transform: translateY(8px) scale(0.95); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }
    .gesture-badge { animation: gesture-in 0.4s cubic-bezier(0.34, 1.56, 0.64, 1); }

    /* Rotating ring */
    @keyframes spin-slow { to { transform: rotate(360deg); } }
    @keyframes spin-rev  { to { transform: rotate(-360deg); } }
    .spin-slow { animation: spin-slow 8s linear infinite; }
    .spin-rev  { animation: spin-rev  5s linear infinite; }

    /* Calibration step */
    .cal-step {
      display: flex;
      align-items: flex-start;
      gap: 14px;
      padding: 14px;
      border-radius: 8px;
      border: 1px solid rgba(255,255,255,0.06);
      transition: all 0.3s;
    }
    .cal-step.done { border-color: rgba(0,255,136,0.3); background: rgba(0,255,136,0.05); }
    .cal-step.active { border-color: rgba(0,245,255,0.3); background: rgba(0,245,255,0.05); }

    /* Chart tooltip */
    .recharts-tooltip-wrapper { outline: none !important; }

    /* Hide recharts default styling */
    .recharts-cartesian-axis-tick text { fill: #475569 !important; font-size: 11px; }

    @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.3} }
    .blink { animation: blink 1.2s infinite; }

    /* Scrollable panel */
    .scroll-y { overflow-y: auto; }

    @keyframes float {
      0%,100% { transform: translateY(0px); }
      50% { transform: translateY(-6px); }
    }
    .float-anim { animation: float 4s ease-in-out infinite; }

    @keyframes glow-pulse {
      0%,100% { box-shadow: 0 0 20px rgba(0,245,255,0.2); }
      50% { box-shadow: 0 0 40px rgba(0,245,255,0.5), 0 0 80px rgba(0,245,255,0.15); }
    }
    .glow-pulse { animation: glow-pulse 3s ease-in-out infinite; }
  `}</style>
);

// ─── CUSTOM RECHARTS TOOLTIP ───────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: "rgba(13,13,19,0.95)",
      border: "1px solid rgba(0,245,255,0.2)",
      borderRadius: 8,
      padding: "8px 14px",
      fontSize: 12,
      fontFamily: "'Share Tech Mono', monospace",
    }}>
      <p style={{ color: "#64748b", marginBottom: 4 }}>t={label}</p>
      {payload.map((p) => (
        <p key={p.dataKey} style={{ color: p.color }}>
          {p.dataKey.toUpperCase()}: {p.value?.toFixed(3)}
        </p>
      ))}
    </div>
  );
};

// ─── MINI LINE CHART ───────────────────────────────────────────────────────────
const MiniLineChart = ({ data, dataKey, color }) => (
  <ResponsiveContainer width="100%" height={48}>
    <LineChart data={data} margin={{ top: 4, right: 0, left: 0, bottom: 0 }}>
      <Line
        type="monotone"
        dataKey={dataKey}
        stroke={color}
        strokeWidth={1.5}
        dot={false}
        isAnimationActive={false}
      />
    </LineChart>
  </ResponsiveContainer>
);

// ─── THREE.JS CANVAS COMPONENT ─────────────────────────────────────────────────
// Uses inline Three.js loaded via script tag
const ThreeCanvas = ({ sensorData }) => {
  const mountRef = useRef(null);
  const threeRef = useRef({});

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Load Three.js from CDN if not loaded
    const initThree = () => {
      const THREE = window.THREE;
      if (!THREE || !mountRef.current) return;

      const container = mountRef.current;
      const W = container.clientWidth;
      const H = container.clientHeight;

      // Scene
      const scene = new THREE.Scene();
      scene.background = null;

      // Camera
      const camera = new THREE.PerspectiveCamera(60, W / H, 0.1, 100);
      camera.position.set(3, 2.5, 4);
      camera.lookAt(0, 0, 0);

      // Renderer
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setSize(W, H);
      renderer.setPixelRatio(window.devicePixelRatio);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      // Axes helper
      const axes = new THREE.AxesHelper(2);
      // Override colors: X=red, Y=green, Z=blue (cyberpunk tinted)
      axes.setColors(
        new THREE.Color("#ff3366"),
        new THREE.Color("#00FF88"),
        new THREE.Color("#00F5FF")
      );
      scene.add(axes);

      // Grid
      const grid = new THREE.GridHelper(6, 12, 0x1a1a2e, 0x1a1a2e);
      grid.position.y = -1.5;
      scene.add(grid);

      // Main tracked object — glowing sphere
      const geo = new THREE.SphereGeometry(0.25, 32, 32);
      const mat = new THREE.MeshPhongMaterial({
        color: 0x00F5FF,
        emissive: 0x00F5FF,
        emissiveIntensity: 0.6,
        shininess: 80,
        transparent: true,
        opacity: 0.9,
      });
      const sphere = new THREE.Mesh(geo, mat);
      scene.add(sphere);

      // Wireframe ring around sphere
      const ringGeo = new THREE.TorusGeometry(0.45, 0.01, 8, 60);
      const ringMat = new THREE.MeshBasicMaterial({ color: 0x9D00FF, transparent: true, opacity: 0.7 });
      const ring1 = new THREE.Mesh(ringGeo, ringMat);
      sphere.add(ring1);

      const ringGeo2 = new THREE.TorusGeometry(0.55, 0.008, 8, 60);
      const ringMat2 = new THREE.MeshBasicMaterial({ color: 0x00F5FF, transparent: true, opacity: 0.4 });
      const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
      ring2.rotation.x = Math.PI / 3;
      sphere.add(ring2);

      // Trail points
      const trailGeo = new THREE.BufferGeometry();
      const trailPositions = new Float32Array(90); // 30 points × 3
      trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPositions, 3));
      const trailMat = new THREE.LineBasicMaterial({ color: 0x00F5FF, transparent: true, opacity: 0.3 });
      const trail = new THREE.Line(trailGeo, trailMat);
      scene.add(trail);

      // Lights
      const ambLight = new THREE.AmbientLight(0x111122, 2);
      scene.add(ambLight);
      const ptLight = new THREE.PointLight(0x00F5FF, 3, 8);
      ptLight.position.set(2, 2, 2);
      scene.add(ptLight);
      const ptLight2 = new THREE.PointLight(0x9D00FF, 2, 8);
      ptLight2.position.set(-2, -1, -2);
      scene.add(ptLight2);

      // Particle field
      const particleCount = 120;
      const particleGeo = new THREE.BufferGeometry();
      const particlePositions = new Float32Array(particleCount * 3);
      for (let i = 0; i < particleCount; i++) {
        particlePositions[i * 3    ] = (Math.random() - 0.5) * 8;
        particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 8;
        particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      }
      particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
      const particleMat = new THREE.PointsMaterial({ color: 0x00F5FF, size: 0.03, transparent: true, opacity: 0.4 });
      const particles = new THREE.Points(particleGeo, particleMat);
      scene.add(particles);

      // Trail history
      const trailHistory = [];

      // Store refs
      threeRef.current = { scene, camera, renderer, sphere, ring1, ring2, trail, trailHistory, particles };

      // Animation
      let animId;
      let t = 0;
      const animate = () => {
        animId = requestAnimationFrame(animate);
        t += 0.016;

        // Move sphere with sine/cosine paths
        const sx = Math.sin(t * 0.5) * 1.2;
        const sy = Math.cos(t * 0.4) * 0.8;
        const sz = Math.sin(t * 0.3) * 1.0;
        sphere.position.set(sx, sy, sz);

        // Rings rotate
        ring1.rotation.x += 0.02;
        ring1.rotation.y += 0.015;
        ring2.rotation.z += 0.025;

        // Update point light
        ptLight.position.set(sx + 0.5, sy + 0.5, sz + 0.5);
        ptLight.intensity = 2 + Math.sin(t * 2) * 0.5;

        // Trail
        trailHistory.push([sx, sy, sz]);
        if (trailHistory.length > 30) trailHistory.shift();
        const pos = trail.geometry.attributes.position.array;
        for (let i = 0; i < trailHistory.length; i++) {
          pos[i * 3    ] = trailHistory[i][0];
          pos[i * 3 + 1] = trailHistory[i][1];
          pos[i * 3 + 2] = trailHistory[i][2];
        }
        trail.geometry.attributes.position.needsUpdate = true;
        trail.geometry.setDrawRange(0, trailHistory.length);

        // Camera slow orbit
        camera.position.x = Math.sin(t * 0.06) * 5;
        camera.position.z = Math.cos(t * 0.06) * 5;
        camera.lookAt(0, 0, 0);

        // Particles drift
        particles.rotation.y += 0.001;

        renderer.render(scene, camera);
      };
      animate();

      // Resize
      const handleResize = () => {
        const W2 = container.clientWidth;
        const H2 = container.clientHeight;
        camera.aspect = W2 / H2;
        camera.updateProjectionMatrix();
        renderer.setSize(W2, H2);
      };
      window.addEventListener("resize", handleResize);
      threeRef.current.cleanup = () => {
        cancelAnimationFrame(animId);
        window.removeEventListener("resize", handleResize);
        renderer.dispose();
        if (container.contains(renderer.domElement)) container.removeChild(renderer.domElement);
      };
    };

    if (!window.THREE) {
      const script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
      script.onload = initThree;
      document.head.appendChild(script);
    } else {
      initThree();
    }

    return () => { threeRef.current.cleanup?.(); };
  }, []);

  // Update sphere glow based on sensor magnitude
  useEffect(() => {
    const { sphere } = threeRef.current;
    if (!sphere || !sensorData) return;
    const mag = Math.sqrt(
      sensorData.accel.x ** 2 + sensorData.accel.y ** 2 + sensorData.accel.z ** 2
    );
    sphere.material.emissiveIntensity = Math.min(0.4 + mag * 0.05, 1.2);
  }, [sensorData]);

  return <div ref={mountRef} style={{ width: "100%", height: "100%", borderRadius: 12 }} />;
};

// ─── SENSOR CARD ───────────────────────────────────────────────────────────────
const SensorCard = ({ title, values, history, color, icon: Icon }) => {
  const axes = ["x", "y", "z"];
  const colors = [NEON_BLUE, NEON_PURPLE, "#00FF88"];

  return (
    <div className="glass-card" style={{ padding: 18 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 14 }}>
        <Icon size={16} color={color} />
        <span style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#64748b" }}>{title}</span>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 12 }}>
        {axes.map((ax, i) => (
          <div key={ax} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 10, color: colors[i], letterSpacing: 1, marginBottom: 4 }}>{ax.toUpperCase()}</div>
            <div
              className="mono"
              style={{ fontSize: 16, fontWeight: 700, color: "#e2e8f0" }}
              key={values[ax]} // force re-render flash
            >
              {values[ax]?.toFixed(2)}
            </div>
          </div>
        ))}
      </div>
      <div style={{ height: 48 }}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={history} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
            <Line type="monotone" dataKey="x" stroke={NEON_BLUE}   strokeWidth={1.2} dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="y" stroke={NEON_PURPLE} strokeWidth={1.2} dot={false} isAnimationActive={false} />
            <Line type="monotone" dataKey="z" stroke="#00FF88"     strokeWidth={1.2} dot={false} isAnimationActive={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// ─── STATUS CARD ───────────────────────────────────────────────────────────────
const StatusCard = ({ battery, wifi, fps, latency }) => (
  <div className="glass-card" style={{ padding: 18 }}>
    <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#64748b", marginBottom: 16 }}>
      System Status
    </div>

    {/* Battery */}
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <IconBattery color="#4ade80" />
          <span style={{ fontSize: 12, color: "#94a3b8" }}>Battery</span>
        </div>
        <span className="mono" style={{ fontSize: 13, color: "#4ade80" }}>{battery}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{
          width: `${battery}%`,
          background: battery > 30 ? "linear-gradient(90deg,#00FF88,#4ade80)" : "linear-gradient(90deg,#ff4444,#ff6666)",
          boxShadow: `0 0 8px ${battery > 30 ? "#00FF8855" : "#ff444455"}`
        }}/>
      </div>
    </div>

    {/* WiFi */}
    <div style={{ marginBottom: 14 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <IconWifi color={NEON_BLUE} />
          <span style={{ fontSize: 12, color: "#94a3b8" }}>Wi-Fi Signal</span>
        </div>
        <span className="mono" style={{ fontSize: 13, color: NEON_BLUE }}>{wifi}%</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{
          width: `${wifi}%`,
          background: `linear-gradient(90deg, ${NEON_PURPLE}, ${NEON_BLUE})`,
          boxShadow: `0 0 8px rgba(0,245,255,0.3)`
        }}/>
      </div>
    </div>

    {/* Metrics row */}
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 8 }}>
      <div style={{ background: "rgba(0,245,255,0.04)", border: "1px solid rgba(0,245,255,0.1)", borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
        <div style={{ fontSize: 10, color: "#64748b", letterSpacing: 1, marginBottom: 4 }}>FPS</div>
        <div className="mono neon-text" style={{ fontSize: 22, fontWeight: 700 }}>{fps}</div>
      </div>
      <div style={{ background: "rgba(157,0,255,0.04)", border: "1px solid rgba(157,0,255,0.1)", borderRadius: 8, padding: "10px 12px", textAlign: "center" }}>
        <div style={{ fontSize: 10, color: "#64748b", letterSpacing: 1, marginBottom: 4 }}>LATENCY</div>
        <div className="mono neon-purple-text" style={{ fontSize: 22, fontWeight: 700 }}>{latency}<span style={{ fontSize: 11 }}>ms</span></div>
      </div>
    </div>
  </div>
);

// ─── GESTURE PANEL ─────────────────────────────────────────────────────────────
const GesturePanel = ({ gesture, confidence }) => {
  const gestureColors = {
    "Swipe Left":  NEON_BLUE,
    "Swipe Right": NEON_BLUE,
    "Tap":         "#00FF88",
    "Double Tap":  "#00FF88",
    "Circle":      NEON_PURPLE,
    "Pinch":       "#ff9900",
    "Flick Up":    "#ff3366",
  };
  const color = gestureColors[gesture] || NEON_BLUE;

  return (
    <div className="glass-card" style={{ padding: 18 }}>
      <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#64748b", marginBottom: 14 }}>
        Gesture Recognition
      </div>

      <div key={gesture} className="gesture-badge" style={{
        background: `${color}11`,
        border: `1px solid ${color}44`,
        borderRadius: 10,
        padding: "14px 18px",
        marginBottom: 14,
        display: "flex",
        alignItems: "center",
        gap: 12,
        boxShadow: `0 0 16px ${color}22`,
      }}>
        <div style={{
          width: 10, height: 10, borderRadius: "50%",
          background: color,
          boxShadow: `0 0 10px ${color}`,
          flexShrink: 0,
        }}/>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: color, letterSpacing: 0.5 }}>{gesture}</div>
          <div style={{ fontSize: 10, color: "#64748b", letterSpacing: 1, marginTop: 2 }}>DETECTED</div>
        </div>
        <div className="mono" style={{ marginLeft: "auto", fontSize: 22, fontWeight: 700, color: color }}>
          {confidence}%
        </div>
      </div>

      <div style={{ marginBottom: 6, display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: 11, color: "#64748b" }}>Confidence</span>
        <span className="mono" style={{ fontSize: 11, color }}>
          {confidence >= 90 ? "HIGH" : confidence >= 65 ? "MED" : "LOW"}
        </span>
      </div>
      <div className="progress-track" style={{ height: 8 }}>
        <div className="progress-fill" style={{
          width: `${confidence}%`,
          background: `linear-gradient(90deg, ${color}99, ${color})`,
          boxShadow: `0 0 10px ${color}55`,
          height: "100%",
          borderRadius: 4,
          transition: "width 0.6s cubic-bezier(0.4,0,0.2,1)",
        }}/>
      </div>
    </div>
  );
};

// ─── ANALYTICS PAGE ────────────────────────────────────────────────────────────
const AnalyticsPage = ({ motionHistory, accelHistory }) => (
  <div style={{ padding: 24, height: "100%", overflowY: "auto" }}>
    <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: 1, marginBottom: 24 }}>
      <span className="neon-text">ANALYTICS</span>
    </h2>

    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
      {/* Motion Trends */}
      <div className="glass-card" style={{ padding: 20, gridColumn: "1 / -1" }}>
        <div style={{ fontSize: 12, letterSpacing: 2, color: "#64748b", marginBottom: 16, textTransform: "uppercase" }}>
          Motion Trends — X / Y / Z
        </div>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={motionHistory} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="time" tick={{ fill: "#475569", fontSize: 10 }} />
            <YAxis tick={{ fill: "#475569", fontSize: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11, color: "#64748b" }} />
            <Line type="monotone" dataKey="x" stroke="#ff3366"  strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="y" stroke={NEON_BLUE} strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="z" stroke={NEON_PURPLE} strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Accelerometer */}
      <div className="glass-card" style={{ padding: 20 }}>
        <div style={{ fontSize: 12, letterSpacing: 2, color: "#64748b", marginBottom: 16, textTransform: "uppercase" }}>
          Accelerometer History
        </div>
        <ResponsiveContainer width="100%" height={180}>
          <LineChart data={accelHistory} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="t" tick={{ fill: "#475569", fontSize: 9 }} />
            <YAxis tick={{ fill: "#475569", fontSize: 9 }} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="x" stroke={NEON_BLUE}   strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="y" stroke={NEON_PURPLE} strokeWidth={1.5} dot={false} />
            <Line type="monotone" dataKey="z" stroke="#00FF88"     strokeWidth={1.5} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Performance */}
      <div className="glass-card" style={{ padding: 20 }}>
        <div style={{ fontSize: 12, letterSpacing: 2, color: "#64748b", marginBottom: 16, textTransform: "uppercase" }}>
          System Performance
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[
            { label: "Accuracy", value: 94.7, color: NEON_BLUE },
            { label: "Precision", value: 91.2, color: NEON_PURPLE },
            { label: "Recall", value: 88.5, color: "#00FF88" },
            { label: "F1 Score", value: 89.8, color: "#ff9900" },
          ].map((m) => (
            <div key={m.label} style={{
              background: `${m.color}08`,
              border: `1px solid ${m.color}22`,
              borderRadius: 8, padding: "12px 14px",
            }}>
              <div style={{ fontSize: 10, color: "#64748b", letterSpacing: 1 }}>{m.label.toUpperCase()}</div>
              <div className="mono" style={{ fontSize: 24, fontWeight: 700, color: m.color, margin: "6px 0 8px" }}>
                {m.value}%
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{
                  width: `${m.value}%`,
                  background: `linear-gradient(90deg, ${m.color}88, ${m.color})`,
                }}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

// ─── CALIBRATION PAGE ──────────────────────────────────────────────────────────
const CalibrationPage = () => {
  const [running, setRunning] = useState(false);
  const [step, setStep]       = useState(-1);
  const [done, setDone]       = useState(false);

  const steps = [
    { title: "Place Device Flat",     desc: "Set the ESP32 on a flat, stable surface. Ensure no vibrations." },
    { title: "Initialize Sensors",    desc: "Warming up MPU6050 sensors. Collecting baseline readings..." },
    { title: "Zero-Point Calibration", desc: "Recording gyroscope drift offsets at rest position." },
    { title: "Accelerometer Offset",  desc: "Measuring gravitational reference. Keep device still." },
    { title: "Motion Range Test",     desc: "Slowly rotate device through all 3 axes." },
    { title: "AI Model Sync",         desc: "Uploading calibration data to gesture recognition model." },
  ];

  const startCalibration = () => {
    if (running) return;
    setRunning(true);
    setDone(false);
    setStep(0);

    let cur = 0;
    const interval = setInterval(() => {
      cur++;
      setStep(cur);
      if (cur >= steps.length) {
        clearInterval(interval);
        setRunning(false);
        setDone(true);
      }
    }, 1500);
  };

  const reset = () => { setStep(-1); setDone(false); setRunning(false); };

  return (
    <div style={{ padding: 24, height: "100%", overflowY: "auto" }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: 1, marginBottom: 8 }}>
        <span className="neon-text">CALIBRATION</span>
      </h2>
      <p style={{ fontSize: 13, color: "#64748b", marginBottom: 24 }}>
        Run this procedure whenever you change mounting position or environment.
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: 20 }}>
        {/* Steps */}
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 11, letterSpacing: 2, color: "#64748b", marginBottom: 16, textTransform: "uppercase" }}>
            Calibration Steps
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {steps.map((s, i) => (
              <div
                key={i}
                className={`cal-step ${i < step ? "done" : i === step ? "active" : ""}`}
              >
                <div style={{
                  width: 28, height: 28, borderRadius: "50%", flexShrink: 0,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  background: i < step ? "rgba(0,255,136,0.15)" : i === step ? "rgba(0,245,255,0.15)" : "rgba(255,255,255,0.05)",
                  border: `1px solid ${i < step ? "#00FF88" : i === step ? NEON_BLUE : "rgba(255,255,255,0.08)"}`,
                  fontSize: 12, fontWeight: 700,
                  color: i < step ? "#00FF88" : i === step ? NEON_BLUE : "#475569",
                  transition: "all 0.3s",
                }}>
                  {i < step ? "✓" : i + 1}
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: i < step ? "#00FF88" : i === step ? NEON_BLUE : "#94a3b8" }}>
                    {s.title}
                  </div>
                  <div style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>{s.desc}</div>
                  {i === step && running && (
                    <div style={{ marginTop: 8 }}>
                      <div className="progress-track">
                        <div style={{
                          height: "100%", borderRadius: 4,
                          background: `linear-gradient(90deg, ${NEON_BLUE}, ${NEON_PURPLE})`,
                          animation: "fill-bar 1.5s linear",
                          boxShadow: `0 0 8px rgba(0,245,255,0.4)`,
                        }}/>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right panel */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Visual feedback */}
          <div className="glass-card" style={{ padding: 20, flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", width: 140, height: 140, marginBottom: 20 }}>
              {/* Outer ring */}
              <div className={running ? "spin-slow" : ""} style={{
                position: "absolute", inset: 0,
                borderRadius: "50%",
                border: `2px solid ${NEON_BLUE}33`,
                borderTopColor: NEON_BLUE,
                boxShadow: `0 0 16px ${NEON_BLUE}44`,
              }}/>
              {/* Middle ring */}
              <div className={running ? "spin-rev" : ""} style={{
                position: "absolute", inset: 16,
                borderRadius: "50%",
                border: `2px solid ${NEON_PURPLE}33`,
                borderBottomColor: NEON_PURPLE,
                boxShadow: `0 0 12px ${NEON_PURPLE}44`,
              }}/>
              {/* Center */}
              <div style={{
                position: "absolute", inset: 32,
                borderRadius: "50%",
                background: done
                  ? "radial-gradient(circle, rgba(0,255,136,0.3), rgba(0,255,136,0.05))"
                  : running
                  ? `radial-gradient(circle, rgba(0,245,255,0.25), rgba(0,245,255,0.05))`
                  : "rgba(255,255,255,0.03)",
                border: `1px solid ${done ? "#00FF88" : running ? NEON_BLUE : "rgba(255,255,255,0.1)"}`,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 28,
                transition: "all 0.5s",
                boxShadow: done ? "0 0 20px rgba(0,255,136,0.4)" : running ? `0 0 20px rgba(0,245,255,0.3)` : "none",
              }}>
                {done ? "✓" : running ? "◎" : "○"}
              </div>
            </div>

            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: done ? "#00FF88" : running ? NEON_BLUE : "#64748b" }}>
                {done ? "Calibration Complete" : running ? `Step ${step + 1} of ${steps.length}` : "Ready to Calibrate"}
              </div>
              <div style={{ fontSize: 11, color: "#475569", marginTop: 4 }}>
                {done ? "All sensors aligned ✓" : running ? steps[step]?.title : "Click start to begin"}
              </div>
            </div>

            <div style={{ display: "flex", gap: 10 }}>
              <button className="btn-neon" onClick={startCalibration} disabled={running}>
                {running ? "Running..." : "Start Calibration"}
              </button>
              {(done || step >= 0) && !running && (
                <button className="btn-neon btn-purple" onClick={reset}>Reset</button>
              )}
            </div>
          </div>

          {/* Device info */}
          <div className="glass-card" style={{ padding: 18 }}>
            <div style={{ fontSize: 11, letterSpacing: 2, color: "#64748b", marginBottom: 14, textTransform: "uppercase" }}>Device Info</div>
            {[
              ["Device", "ESP32-WROOM-32"],
              ["Sensor", "MPU-6050"],
              ["Firmware", "v2.1.4"],
              ["Sampling Rate", "100 Hz"],
              ["Last Calibrated", done ? "Just now" : "23 Apr 2025"],
            ].map(([k, v]) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
                <span style={{ fontSize: 12, color: "#64748b" }}>{k}</span>
                <span className="mono" style={{ fontSize: 12, color: "#94a3b8" }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── SETTINGS PAGE ─────────────────────────────────────────────────────────────
const SettingsPage = () => {
  const [vals, setVals] = useState({
    sampleRate: 100,
    sensitivity: 70,
    gestureThreshold: 80,
    ws: "ws://192.168.1.100:81",
    darkMode: true,
    notifications: true,
    aiGestures: true,
    trailLength: 30,
  });

  const toggle = (k) => setVals(v => ({ ...v, [k]: !v[k] }));
  const range = (k, val) => setVals(v => ({ ...v, [k]: val }));

  return (
    <div style={{ padding: 24, height: "100%", overflowY: "auto" }}>
      <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: 1, marginBottom: 24 }}>
        <span className="neon-text">SETTINGS</span>
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
        {/* Sensor Config */}
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 11, letterSpacing: 2, color: "#64748b", marginBottom: 16, textTransform: "uppercase" }}>Sensor Configuration</div>

          {[
            { label: "Sample Rate", key: "sampleRate", min: 10, max: 200, unit: "Hz" },
            { label: "Sensitivity", key: "sensitivity", min: 0, max: 100, unit: "%" },
            { label: "Gesture Threshold", key: "gestureThreshold", min: 50, max: 100, unit: "%" },
            { label: "Trail Length", key: "trailLength", min: 5, max: 100, unit: "pts" },
          ].map(({ label, key, min, max, unit }) => (
            <div key={key} style={{ marginBottom: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>{label}</span>
                <span className="mono" style={{ fontSize: 13, color: NEON_BLUE }}>{vals[key]} {unit}</span>
              </div>
              <input
                type="range" min={min} max={max} value={vals[key]}
                onChange={(e) => range(key, +e.target.value)}
                style={{
                  width: "100%", accentColor: NEON_BLUE,
                  background: "transparent", cursor: "pointer",
                }}
              />
            </div>
          ))}
        </div>

        {/* Connection */}
        <div className="glass-card" style={{ padding: 20 }}>
          <div style={{ fontSize: 11, letterSpacing: 2, color: "#64748b", marginBottom: 16, textTransform: "uppercase" }}>Connection</div>

          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 12, color: "#64748b", marginBottom: 6, display: "block" }}>WebSocket URL (ESP32)</label>
            <input
              value={vals.ws}
              onChange={(e) => setVals(v => ({ ...v, ws: e.target.value }))}
              style={{
                width: "100%", background: "rgba(0,245,255,0.03)",
                border: "1px solid rgba(0,245,255,0.15)",
                borderRadius: 6, padding: "10px 12px",
                color: NEON_BLUE, fontSize: 13,
                fontFamily: "'Share Tech Mono', monospace",
                outline: "none",
              }}
            />
          </div>

          <button className="btn-neon" style={{ width: "100%", textAlign: "center" }}>
            Connect to ESP32
          </button>

          <div style={{ marginTop: 20, display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "AI Gesture Recognition", key: "aiGestures" },
              { label: "Desktop Notifications", key: "notifications" },
            ].map(({ label, key }) => (
              <div key={key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 13, color: "#94a3b8" }}>{label}</span>
                <div
                  onClick={() => toggle(key)}
                  style={{
                    width: 44, height: 24, borderRadius: 12, cursor: "pointer",
                    background: vals[key] ? `linear-gradient(90deg, ${NEON_PURPLE}, ${NEON_BLUE})` : "rgba(255,255,255,0.1)",
                    position: "relative",
                    boxShadow: vals[key] ? `0 0 12px rgba(0,245,255,0.4)` : "none",
                    transition: "all 0.3s",
                  }}
                >
                  <div style={{
                    position: "absolute",
                    top: 3, left: vals[key] ? 23 : 3,
                    width: 18, height: 18, borderRadius: "50%",
                    background: "#fff",
                    transition: "left 0.3s",
                    boxShadow: "0 1px 4px rgba(0,0,0,0.4)",
                  }}/>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About */}
        <div className="glass-card" style={{ padding: 20, gridColumn: "1 / -1" }}>
          <div style={{ fontSize: 11, letterSpacing: 2, color: "#64748b", marginBottom: 16, textTransform: "uppercase" }}>About AirTrace Lite</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16 }}>
            {[
              ["Version", "1.0.0"],
              ["Build", "2025.04.22"],
              ["Model", "ESP32-WROOM-32"],
              ["License", "MIT Open Source"],
            ].map(([k, v]) => (
              <div key={k} style={{ background: "rgba(0,245,255,0.03)", border: "1px solid rgba(0,245,255,0.08)", borderRadius: 8, padding: "12px 14px" }}>
                <div style={{ fontSize: 10, color: "#475569", letterSpacing: 1, marginBottom: 4 }}>{k.toUpperCase()}</div>
                <div className="mono" style={{ fontSize: 13, color: "#94a3b8" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// ─── DASHBOARD MAIN VIEW ───────────────────────────────────────────────────────
const DashboardView = ({ sensor, accelHistory, gyroHistory, motionHistory, status, gesture, confidence }) => (
  <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gridTemplateRows: "auto auto", gap: 16, padding: 20, height: "100%", overflowY: "auto" }}>

    {/* 3D Panel */}
    <div className="glass-card glow-pulse" style={{ minHeight: 340, padding: 0, overflow: "hidden", gridRow: "1 / 3", display: "flex", flexDirection: "column" }}>
      <div style={{ padding: "14px 18px", borderBottom: "1px solid rgba(0,245,255,0.08)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#64748b" }}>Live 3D Tracking</div>
          <div style={{ fontSize: 10, color: "#475569", marginTop: 2 }}>
            X <span style={{ color: "#ff3366" }}>■</span>&nbsp;
            Y <span style={{ color: "#00FF88" }}>■</span>&nbsp;
            Z <span style={{ color: NEON_BLUE }}>■</span>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <span className="blink" style={{ width: 6, height: 6, borderRadius: "50%", background: "#00FF88", display: "inline-block", boxShadow: "0 0 8px #00FF88" }}/>
          <span style={{ fontSize: 10, color: "#4ade80", letterSpacing: 1 }}>LIVE</span>
        </div>
      </div>
      <div style={{ flex: 1, minHeight: 300 }}>
        <ThreeCanvas sensorData={sensor} />
      </div>

      {/* Axis readout strip */}
      <div style={{ padding: "10px 18px", borderTop: "1px solid rgba(0,245,255,0.08)", display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10 }}>
        {[["X", sensor.accel.x, "#ff3366"], ["Y", sensor.accel.y, "#00FF88"], ["Z", sensor.accel.z, NEON_BLUE]].map(([ax, val, c]) => (
          <div key={ax} style={{ textAlign: "center" }}>
            <div style={{ fontSize: 9, color: c, letterSpacing: 1, marginBottom: 2 }}>{ax}-AXIS</div>
            <div className="mono" style={{ fontSize: 14, color: c }}>{val?.toFixed(3)}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Right column */}
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      {/* Sensor cards stacked */}
      <SensorCard
        title="Accelerometer (m/s²)"
        values={sensor.accel}
        history={accelHistory}
        color={NEON_BLUE}
        icon={IconCpu}
      />
      <SensorCard
        title="Gyroscope (°/s)"
        values={sensor.gyro}
        history={gyroHistory}
        color={NEON_PURPLE}
        icon={IconTarget}
      />
      <StatusCard
        battery={status.battery}
        wifi={status.wifi}
        fps={status.fps}
        latency={status.latency}
      />
      <GesturePanel gesture={gesture} confidence={confidence} />
    </div>
  </div>
);

// ─── HEADER ────────────────────────────────────────────────────────────────────
const Header = ({ connected }) => (
  <header style={{
    height: 56,
    background: "rgba(13,13,19,0.9)",
    borderBottom: "1px solid rgba(0,245,255,0.1)",
    display: "flex",
    alignItems: "center",
    padding: "0 24px",
    backdropFilter: "blur(20px)",
    zIndex: 100,
    position: "relative",
    flexShrink: 0,
  }}>
    {/* Logo */}
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <div style={{
        width: 32, height: 32,
        background: `linear-gradient(135deg, ${NEON_BLUE}, ${NEON_PURPLE})`,
        borderRadius: 8,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 16, fontWeight: 800,
        boxShadow: `0 0 16px rgba(0,245,255,0.4)`,
        color: "#0D0D0D",
      }}>A</div>
      <div>
        <div style={{ fontSize: 16, fontWeight: 700, letterSpacing: 2, lineHeight: 1 }}>
          <span className="neon-text">AIR</span>
          <span style={{ color: "#e2e8f0" }}>TRACE</span>
          <span style={{ fontSize: 11, color: "#64748b", marginLeft: 6 }}>LITE</span>
        </div>
        <div style={{ fontSize: 9, color: "#475569", letterSpacing: 2, marginTop: 1 }}>3D MOTION TRACKING SYSTEM</div>
      </div>
    </div>

    <div style={{ flex: 1 }} />

    {/* Status indicators */}
    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        <IconCpu size={14} color="#64748b" />
        <span className="mono" style={{ fontSize: 11, color: "#64748b" }}>ESP32</span>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8, background: connected ? "rgba(0,255,136,0.08)" : "rgba(255,68,68,0.08)", border: `1px solid ${connected ? "#00FF8844" : "#ff444444"}`, borderRadius: 20, padding: "4px 12px" }}>
        <div className={connected ? "pulse-dot" : ""} style={{
          width: 7, height: 7, borderRadius: "50%",
          background: connected ? "#4ade80" : "#ff4444",
          boxShadow: connected ? "0 0 6px #4ade80" : "0 0 6px #ff4444",
        }}/>
        <span style={{ fontSize: 11, fontWeight: 600, color: connected ? "#4ade80" : "#ff4444", letterSpacing: 1 }}>
          {connected ? "CONNECTED" : "DISCONNECTED"}
        </span>
      </div>

      <div className="mono" style={{ fontSize: 11, color: "#475569" }}>
        {new Date().toLocaleTimeString()}
      </div>
    </div>
  </header>
);

// ─── SIDEBAR ───────────────────────────────────────────────────────────────────
const Sidebar = ({ active, onNav }) => (
  <aside style={{
    width: 200,
    background: "rgba(13,13,19,0.95)",
    borderRight: "1px solid rgba(0,245,255,0.08)",
    display: "flex",
    flexDirection: "column",
    padding: "20px 12px",
    gap: 4,
    flexShrink: 0,
  }}>
    <div style={{ fontSize: 9, letterSpacing: 2, color: "#334155", marginBottom: 12, marginLeft: 4 }}>NAVIGATION</div>
    {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
      <div
        key={id}
        className={`nav-item ${active === id ? "active" : ""}`}
        onClick={() => onNav(id)}
      >
        <Icon size={16} color={active === id ? NEON_BLUE : "#64748b"} />
        <span style={{ fontSize: 12 }}>{label}</span>
        {active === id && (
          <div style={{ marginLeft: "auto", width: 4, height: 4, borderRadius: "50%", background: NEON_BLUE, boxShadow: `0 0 6px ${NEON_BLUE}` }}/>
        )}
      </div>
    ))}

    <div style={{ flex: 1 }} />

    {/* Bottom info */}
    <div style={{
      background: "rgba(0,245,255,0.04)",
      border: "1px solid rgba(0,245,255,0.08)",
      borderRadius: 8,
      padding: "12px",
      marginTop: 8,
    }}>
      <div style={{ fontSize: 9, letterSpacing: 1, color: "#475569", marginBottom: 6 }}>DEVICE</div>
      <div className="mono" style={{ fontSize: 11, color: "#64748b" }}>ESP32-WROOM-32</div>
      <div className="mono" style={{ fontSize: 11, color: "#475569", marginTop: 2 }}>FW v2.1.4</div>
    </div>
  </aside>
);

// ─── LIVE TRACKING PAGE ────────────────────────────────────────────────────────
const LiveTrackingPage = ({ sensor, motionHistory }) => (
  <div style={{ padding: 24, height: "100%", display: "flex", flexDirection: "column", gap: 16, overflowY: "auto" }}>
    <h2 style={{ fontSize: 22, fontWeight: 700, letterSpacing: 1 }}>
      <span className="neon-text">LIVE TRACKING</span>
    </h2>

    <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 16, flex: 1, minHeight: 0 }}>
      {/* Big 3D view */}
      <div className="glass-card glow-pulse" style={{ minHeight: 400, overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ padding: "12px 16px", borderBottom: "1px solid rgba(0,245,255,0.08)", display: "flex", alignItems: "center", gap: 8 }}>
          <span className="blink" style={{ width: 7, height: 7, borderRadius: "50%", background: "#4ade80", display: "inline-block", boxShadow: "0 0 8px #4ade80" }}/>
          <span style={{ fontSize: 11, letterSpacing: 2, color: "#64748b", textTransform: "uppercase" }}>3D Motion View</span>
        </div>
        <div style={{ flex: 1, minHeight: 350 }}>
          <ThreeCanvas sensorData={sensor} />
        </div>
      </div>

      {/* Side panel */}
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {/* Raw position */}
        <div className="glass-card" style={{ padding: 18 }}>
          <div style={{ fontSize: 11, letterSpacing: 2, color: "#64748b", marginBottom: 14, textTransform: "uppercase" }}>Raw Position Vector</div>
          {["x", "y", "z"].map((ax, i) => {
            const val = sensor.accel[ax];
            const pct = Math.min(((val + 15) / 30) * 100, 100);
            const colors = [NEON_BLUE, NEON_PURPLE, "#00FF88"];
            return (
              <div key={ax} style={{ marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 12, color: colors[i], letterSpacing: 1 }}>{ax.toUpperCase()}-AXIS</span>
                  <span className="mono" style={{ fontSize: 14, color: colors[i] }}>{val?.toFixed(4)}</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${colors[i]}66, ${colors[i]})`,
                    boxShadow: `0 0 8px ${colors[i]}55`,
                  }}/>
                </div>
              </div>
            );
          })}
        </div>

        {/* Motion chart */}
        <div className="glass-card" style={{ padding: 18, flex: 1 }}>
          <div style={{ fontSize: 11, letterSpacing: 2, color: "#64748b", marginBottom: 14, textTransform: "uppercase" }}>Motion History</div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={motionHistory.slice(-30)} margin={{ top: 4, right: 4, left: -20, bottom: 4 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" />
              <YAxis tick={{ fill: "#475569", fontSize: 9 }} />
              <Tooltip content={<CustomTooltip />} />
              <Line type="monotone" dataKey="x" stroke={NEON_BLUE}   strokeWidth={1.5} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="y" stroke={NEON_PURPLE} strokeWidth={1.5} dot={false} isAnimationActive={false} />
              <Line type="monotone" dataKey="z" stroke="#00FF88"     strokeWidth={1.5} dot={false} isAnimationActive={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </div>
);

// ─── ROOT APP ──────────────────────────────────────────────────────────────────
export default function App() {
  // ── State ──────────────────────────────────────────────────────────────────
  const [page, setPage]           = useState("dashboard");
  const [connected, setConnected] = useState(true);
  const [sensor, setSensor]       = useState(generateSensorData());
  const [accelHistory, setAccelHistory] = useState([]);
  const [gyroHistory,  setGyroHistory ] = useState([]);
  const [motionHistory, setMotionHistory] = useState(() =>
    Array.from({ length: 40 }, (_, i) => generateMotionPoint(i))
  );
  const [status, setStatus] = useState({ battery: 78, wifi: 82, fps: 60, latency: 12 });
  const [gesture, setGesture]     = useState("Swipe Right");
  const [confidence, setConfidence] = useState(92);
  const tickRef = useRef(0);

  // ── Simulated real-time data loop ──────────────────────────────────────────
  // NOTE: To integrate real ESP32 WebSocket, replace setInterval with:
  //   const ws = new WebSocket("ws://192.168.x.x:81");
  //   ws.onmessage = (e) => { const data = JSON.parse(e.data); setSensor(data); };

  useEffect(() => {
    const interval = setInterval(() => {
      tickRef.current++;
      const t = tickRef.current;

      // Sensor data
      const newSensor = generateSensorData();
      setSensor(newSensor);

      // Accel history (last 30 pts)
      setAccelHistory(prev => {
        const next = [...prev, { t, ...newSensor.accel }];
        return next.slice(-30);
      });
      setGyroHistory(prev => {
        const next = [...prev, { t, ...newSensor.gyro }];
        return next.slice(-30);
      });

      // Motion history
      setMotionHistory(prev => {
        const next = [...prev, generateMotionPoint(t)];
        return next.slice(-60);
      });

      // System status drift
      setStatus(prev => ({
        battery: Math.max(10, Math.min(100, prev.battery + rand(-0.3, 0.1))),
        wifi: Math.max(50, Math.min(100, prev.wifi + rand(-1, 1))),
        fps: Math.round(Math.max(40, Math.min(120, prev.fps + rand(-2, 2)))),
        latency: Math.round(Math.max(4, Math.min(50, prev.latency + rand(-2, 2)))),
      }));

      // Gesture change every ~4s
      if (t % 8 === 0) {
        setGesture(GESTURES[Math.floor(Math.random() * GESTURES.length)]);
        setConfidence(Math.round(rand(65, 99)));
      }

      // Simulate occasional disconnect
      if (t % 47 === 0) {
        setConnected(false);
        setTimeout(() => setConnected(true), 2000);
      }
    }, 500); // 2 FPS UI update (actual sim runs at sensor resolution)

    return () => clearInterval(interval);
  }, []);

  // ── Render ──────────────────────────────────────────────────────────────────
  return (
    <>
      <GlobalStyle />
      <div className="scanline" />
      <div className="grid-bg" />

      <div style={{
        position: "relative",
        zIndex: 1,
        display: "flex",
        flexDirection: "column",
        height: "100vh",
        overflow: "hidden",
      }}>
        <Header connected={connected} />

        <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
          <Sidebar active={page} onNav={setPage} />

          <main style={{ flex: 1, overflow: "hidden", position: "relative" }}>
            {page === "dashboard" && (
              <DashboardView
                sensor={sensor}
                accelHistory={accelHistory}
                gyroHistory={gyroHistory}
                motionHistory={motionHistory}
                status={status}
                gesture={gesture}
                confidence={confidence}
              />
            )}
            {page === "tracking" && (
              <LiveTrackingPage sensor={sensor} motionHistory={motionHistory} />
            )}
            {page === "analytics" && (
              <AnalyticsPage motionHistory={motionHistory} accelHistory={accelHistory} />
            )}
            {page === "calibration" && <CalibrationPage />}
            {page === "settings"    && <SettingsPage />}
          </main>
        </div>
      </div>

      {/* CSS fill-bar keyframe for calibration */}
      <style>{`
        @keyframes fill-bar {
          from { width: 0%; }
          to   { width: 100%; }
        }
        input[type='range'] { -webkit-appearance: none; height: 4px; border-radius: 4px; background: rgba(0,245,255,0.1); }
        input[type='range']::-webkit-slider-thumb { -webkit-appearance: none; width: 14px; height: 14px; border-radius: 50%; background: #00F5FF; cursor: pointer; box-shadow: 0 0 8px rgba(0,245,255,0.6); }
      `}</style>
    </>
  );
}