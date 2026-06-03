import React, { useEffect, useMemo, useRef, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Lenis from "lenis";
import SakuraPreloader from "./SakuraPreloader";


import {
  ArrowRight, ChevronLeft, ChevronRight, Clock3, Globe, Mail, Heart,
  MapPin, Menu, Play, ShieldCheck, Sparkles, Star, X, ShoppingCart,
  Plus, Minus, Trash2, Palette, Type, Sliders, ChevronDown, ChevronUp,
  Check, Settings2, Package, TrendingUp,
} from "lucide-react";

// ─── DATA ────────────────────────────────────────────────────────────────────

const heroSlides = [
  {
    image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=1600&q=80",
    title: "Artisan sweets baked for unforgettable moments.",
    subtitle: "Handcrafted desserts, warm luxury styling, and modern micro-interactions.",
  },
  {
    image: "https://images.unsplash.com/photo-1486427944299-d1955d23e34d?auto=format&fit=crop&w=1600&q=80",
    title: "Fresh layers, soft textures, and a little bit of magic.",
    subtitle: "Signature cakes, buttery pastries, and celebration-ready boxes made daily.",
  },
  {
    image: "https://images.unsplash.com/photo-1464306076886-da185f6a9d05?auto=format&fit=crop&w=1600&q=80",
    title: "Desserts that feel elegant, warm, and joyfully indulgent.",
    subtitle: "Custom cakes, festive treats, quick delivery — pure luxury every bite.",
  },
];

const menuItems = [
  { id: "01", name: "Rose Velvet Cake", desc: "Soft sponge with rose cream, berry compote, and petal dust.", price: 899, image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80", category: "Cakes", badge: "Bestseller" },
  { id: "02", name: "Belgian Truffle Slice", desc: "Deep chocolate layers finished with glossy ganache and cocoa nibs.", price: 249, image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80", category: "Pastries", badge: "Chef's Pick" },
  { id: "03", name: "Butter Croissant", desc: "Crisp laminated layers with a rich buttery center and delicate flake.", price: 129, image: "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=900&q=80", category: "Pastries", badge: null },
  { id: "04", name: "Berry Macaron Box", desc: "A vibrant box of raspberry, vanilla bean, and pistachio shells.", price: 449, image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80", category: "Boxes", badge: "Popular" },
  { id: "05", name: "Mango Cheesecake Jar", desc: "Creamy cheesecake mousse with biscuit crumb and Alphonso glaze.", price: 199, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80", category: "Desserts", badge: "Seasonal" },
  { id: "06", name: "Pistachio Éclair", desc: "Choux pastry filled with pistachio custard and gold leaf finish.", price: 179, image: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80", category: "Pastries", badge: "New" },
];

const gallery = [
  "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1517686469429-8bdb88b9f907?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
];

const testimonials = [
  { name: "Emily Thompson", role: "Regular Customer", text: "Their cakes feel premium without being overdone. The whole experience is clean, elegant, and memorable.", image: "https://i.pravatar.cc/100?img=32", rating: 5 },
  { name: "David Rodriguez", role: "Food Blogger", text: "The redesigned experience feels fast, modern, and polished. Every bite is a story — and this page tells it beautifully.", image: "https://i.pravatar.cc/100?img=12", rating: 5 },
  { name: "Priya Nair", role: "Event Planner", text: "I've ordered custom cakes three times now. The quality is unmatched and delivery is always on time.", image: "https://i.pravatar.cc/100?img=47", rating: 5 },
];

const stats = [
  { value: "25+", label: "Fresh Recipes", icon: "🍰" },
  { value: "12 min", label: "Avg Delivery", icon: "⚡" },
  { value: "4.9/5", label: "Happy Reviews", icon: "⭐" },
];

// Theme presets
const themePresets = [
  { name: "Rose Dusk", accent: "#e8536a", accentSoft: "#f6b5c1", bg: "#140c09", bgSoft: "#1d120f" },
  { name: "Midnight Plum", accent: "#9b5de5", accentSoft: "#d4b8f7", bg: "#0d0813", bgSoft: "#150d1e" },
  { name: "Copper Spice", accent: "#d4701f", accentSoft: "#f5c48a", bg: "#0f0c09", bgSoft: "#1c1510" },
  { name: "Forest Sage", accent: "#3d9a6e", accentSoft: "#a8e0c8", bg: "#080f0b", bgSoft: "#0e1a13" },
  { name: "Ocean Depth", accent: "#2e86c1", accentSoft: "#a9d4f5", bg: "#070c14", bgSoft: "#0d1628" },
  { name: "Gold Luxe", accent: "#c9a227", accentSoft: "#f0d98e", bg: "#0c0a04", bgSoft: "#1a1608" },
];

const fontOptions = [
  { name: "Georgia", value: "Georgia, serif" },
  { name: "Playfair", value: "'Playfair Display', Georgia, serif" },
  { name: "Cormorant", value: "'Cormorant Garamond', Georgia, serif" },
  { name: "Modern", value: "'DM Serif Display', Georgia, serif" },
];

const radiusOptions = [
  { name: "Sharp", value: "8px" },
  { name: "Soft", value: "20px" },
  { name: "Round", value: "28px" },
  { name: "Pill", value: "40px" },
];

// ─── COMPONENTS ──────────────────────────────────────────────────────────────

function SectionTag({ label, dark = false }) {
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 12, marginBottom: 22 }}>
      <span style={{ width: 34, height: 1, background: dark ? "#8d5f52" : "var(--accent)", display: "inline-block" }} />
      <span style={{ fontSize: 11, letterSpacing: "0.32em", textTransform: "uppercase", color: dark ? "#8d5f52" : "var(--accent-soft)", fontFamily: "inherit" }}>
        {label}
      </span>
    </div>
  );
}

function FloatingOrb({ style }) {
  return <div style={{ position: "fixed", borderRadius: "999px", filter: "blur(70px)", pointerEvents: "none", zIndex: 0, opacity: 0.18, ...style }} />;
}

function HeartParticle({ x, y, targetX, targetY, rotation, duration, scale, onComplete }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, x: x - 12, y: y - 12, rotate: rotation }}
      animate={{ 
        opacity: [0, 1, 0.9, 0], 
        scale: [0, scale * 1.3, scale * 1.1, scale * 0.5], 
        y: targetY, 
        x: targetX,
        rotate: rotation
      }}
      transition={{ 
        duration: duration, 
        times: [0, 0.15, 0.6, 1], // quick appear, hold opacity, then fade out
        ease: "easeOut" 
      }}
      onAnimationComplete={onComplete}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        pointerEvents: "none",
        zIndex: 9999,
        color: "var(--accent)",
        filter: "drop-shadow(0 0 12px var(--accent))",
      }}
    >
      <Heart size={24} fill="currentColor" />
    </motion.div>
  );
}

function MouseTrail() {
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    let lastX = 0;
    let lastY = 0;

    const handleMouseMove = (e) => {
      if (lastX === 0 && lastY === 0) {
        lastX = e.clientX;
        lastY = e.clientY;
        return;
      }

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 2) return; // lower threshold for even smoother trail

      const angle = Math.atan2(dy, dx) * (180 / Math.PI);
      const rotation = angle + 90; // Top of the heart points to movement direction

      // Interpolate for ultra smooth continuous trail
      const steps = Math.max(1, Math.min(15, Math.floor(distance / 6)));
      const newParticles = [];

      for (let i = 1; i <= steps; i++) {
        const t = i / steps;
        const curX = lastX + dx * t;
        const curY = lastY + dy * t;

        newParticles.push({
          id: Date.now() + Math.random() + i,
          x: curX,
          y: curY,
          // drift a bit more smoothly along the path
          targetX: curX + dx * 0.5 + (Math.random() - 0.5) * 12,
          targetY: curY + dy * 0.5 + (Math.random() - 0.5) * 12,
          rotation: rotation,
          // longer duration for delayed fade
          duration: 0.8 + Math.random() * 0.4,
          // bigger base scale
          scale: 0.6 + Math.random() * 0.4
        });
      }

      lastX = e.clientX;
      lastY = e.clientY;

      // Increase max particles array to accommodate longer durations without them popping out early
      setParticles(prev => [...prev.slice(-120), ...newParticles]);
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <AnimatePresence>
      {particles.map(p => (
        <HeartParticle 
          key={p.id} 
          x={p.x} 
          y={p.y} 
          targetX={p.targetX}
          targetY={p.targetY}
          rotation={p.rotation}
          duration={p.duration}
          scale={p.scale}
          onComplete={() => setParticles(prev => prev.filter(item => item.id !== p.id))} 
        />
      ))}
    </AnimatePresence>
  );
}

// ─── CART DRAWER ─────────────────────────────────────────────────────────────

function CartDrawer({ cart, onClose, onRemove, onQty, theme }) {
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const tax = Math.round(total * 0.05);
  const delivery = total > 499 ? 0 : 49;

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ type: "spring", damping: 28, stiffness: 220 }}
      style={{
        position: "fixed", top: 0, right: 0, bottom: 0, zIndex: 200,
        width: "min(420px, 95vw)",
        background: "linear-gradient(180deg, #1a0f0c 0%, #110907 100%)",
        borderLeft: "1px solid rgba(255,255,255,0.08)",
        display: "flex", flexDirection: "column",
        boxShadow: "-30px 0 80px rgba(0,0,0,0.5)",
      }}
    >
      {/* Header */}
      <div style={{ padding: "24px 24px 18px", borderBottom: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <ShoppingCart size={20} color="var(--accent)" />
            <h3 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 22, color: "white" }}>Your Cart</h3>
            {count > 0 && (
              <span style={{ background: "var(--accent)", color: "white", borderRadius: "999px", fontSize: 12, padding: "2px 8px", fontWeight: 600 }}>{count}</span>
            )}
          </div>
          <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.45)", fontSize: 13 }}>{count} item{count !== 1 ? "s" : ""} in your order</p>
        </div>
        <button onClick={onClose} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "999px", width: 36, height: 36, display: "grid", placeItems: "center", cursor: "pointer" }}>
          <X size={16} />
        </button>
      </div>

      {/* Items */}
      <div style={{ flex: 1, overflowY: "auto", padding: "16px 24px" }}>
        {cart.length === 0 ? (
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100%", color: "rgba(255,255,255,0.4)", gap: 14 }}>
            <ShoppingCart size={48} strokeWidth={1} />
            <p style={{ margin: 0, fontSize: 16 }}>Your cart is empty</p>
            <p style={{ margin: 0, fontSize: 13 }}>Add items from the menu</p>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {cart.map(item => (
              <motion.div key={item.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                style={{ display: "flex", gap: 14, background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)", borderRadius: 18, padding: 14, alignItems: "center" }}>
                <img src={item.image} alt={item.name} style={{ width: 56, height: 56, borderRadius: 12, objectFit: "cover", flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ margin: "0 0 2px", fontFamily: "Georgia, serif", fontSize: 15, color: "white", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{item.name}</p>
                  <p style={{ margin: 0, color: "var(--accent)", fontSize: 14, fontFamily: "Georgia, serif" }}>₹{item.price}</p>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
                  <button onClick={() => onQty(item.id, -1)} style={{ width: 28, height: 28, borderRadius: "999px", border: "1px solid rgba(255,255,255,0.15)", background: "rgba(255,255,255,0.05)", color: "white", display: "grid", placeItems: "center", cursor: "pointer" }}>
                    <Minus size={12} />
                  </button>
                  <span style={{ color: "white", fontSize: 14, minWidth: 20, textAlign: "center" }}>{item.qty}</span>
                  <button onClick={() => onQty(item.id, 1)} style={{ width: 28, height: 28, borderRadius: "999px", border: "1px solid rgba(255,255,255,0.15)", background: "var(--accent)", color: "white", display: "grid", placeItems: "center", cursor: "pointer" }}>
                    <Plus size={12} />
                  </button>
                  <button onClick={() => onRemove(item.id)} style={{ width: 28, height: 28, borderRadius: "999px", border: "1px solid rgba(255,100,100,0.2)", background: "rgba(255,80,80,0.07)", color: "#ff6b6b", display: "grid", placeItems: "center", cursor: "pointer", marginLeft: 4 }}>
                    <Trash2 size={12} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Summary */}
      {cart.length > 0 && (
        <div style={{ padding: "18px 24px 28px", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 18 }}>
            {[
              ["Subtotal", `₹${total}`],
              ["GST (5%)", `₹${tax}`],
              ["Delivery", delivery === 0 ? "FREE 🎉" : `₹${delivery}`],
            ].map(([label, val]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between" }}>
                <span style={{ color: "rgba(255,255,255,0.55)", fontSize: 14 }}>{label}</span>
                <span style={{ color: "white", fontSize: 14 }}>{val}</span>
              </div>
            ))}
            <div style={{ height: 1, background: "rgba(255,255,255,0.08)", margin: "4px 0" }} />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "white", fontWeight: 600, fontSize: 16 }}>Total</span>
              <span style={{ color: "var(--accent)", fontFamily: "Georgia, serif", fontSize: 22, fontWeight: 400 }}>₹{total + tax + delivery}</span>
            </div>
          </div>
          {delivery > 0 && (
            <p style={{ margin: "0 0 14px", color: "rgba(255,255,255,0.45)", fontSize: 12, textAlign: "center" }}>
              Add ₹{499 - total} more for FREE delivery!
            </p>
          )}
          <button style={{ width: "100%", padding: "16px", borderRadius: "var(--radius)", border: 0, background: "linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent), black 20%))", color: "white", fontSize: 16, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <Package size={18} /> Place Order
          </button>
        </div>
      )}
    </motion.div>
  );
}

// ─── CUSTOMIZER PANEL ─────────────────────────────────────────────────────────

function CustomizerPanel({ theme, setTheme, customizerOpen, setCustomizerOpen }) {
  const [section, setSection] = useState("theme");

  const sections = [
    { id: "theme", label: "Theme", icon: <Palette size={16} /> },
    { id: "font", label: "Font", icon: <Type size={16} /> },
    { id: "layout", label: "Layout", icon: <Sliders size={16} /> },
  ];

  return (
    <>
      {/* Toggle Button */}
      <motion.button
        onClick={() => setCustomizerOpen(o => !o)}
        style={{
          position: "fixed", left: customizerOpen ? 290 : 0, top: "50%", transform: "translateY(-50%)",
          zIndex: 120, background: "var(--accent)", border: 0, color: "white",
          padding: "12px 8px", borderRadius: "0 12px 12px 0",
          cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 6,
          boxShadow: "4px 0 24px rgba(0,0,0,0.3)",
          transition: "left 0.35s cubic-bezier(0.4,0,0.2,1)",
        }}
        whileHover={{ scale: 1.04 }}
        title="Customize"
      >
        <Settings2 size={16} />
        <span style={{ writingMode: "vertical-rl", textOrientation: "mixed", fontSize: 10, letterSpacing: "0.18em", textTransform: "uppercase" }}>Style</span>
      </motion.button>

      {/* Panel */}
      <AnimatePresence>
        {customizerOpen && (
          <motion.div
            initial={{ x: -300 }}
            animate={{ x: 0 }}
            exit={{ x: -300 }}
            transition={{ type: "spring", damping: 28, stiffness: 220 }}
            style={{
              position: "fixed", left: 0, top: 0, bottom: 0, zIndex: 110,
              width: 290, background: "linear-gradient(180deg, #1a0f0c 0%, #0f0907 100%)",
              borderRight: "1px solid rgba(255,255,255,0.08)",
              display: "flex", flexDirection: "column", overflowY: "auto",
              boxShadow: "8px 0 40px rgba(0,0,0,0.4)",
            }}
          >
            {/* Header */}
            <div style={{ padding: "24px 20px 16px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <Palette size={18} color="var(--accent)" />
                  <h3 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 18, color: "white" }}>Customize</h3>
                </div>
                <button onClick={() => setCustomizerOpen(false)} style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", color: "white", borderRadius: "999px", width: 30, height: 30, display: "grid", placeItems: "center", cursor: "pointer" }}>
                  <X size={14} />
                </button>
              </div>
              <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.4)", fontSize: 12 }}>Personalize your experience</p>
            </div>

            {/* Tabs */}
            <div style={{ display: "flex", gap: 4, padding: "12px 12px 0" }}>
              {sections.map(s => (
                <button key={s.id} onClick={() => setSection(s.id)}
                  style={{ flex: 1, padding: "8px 4px", borderRadius: 10, border: "1px solid", cursor: "pointer", fontSize: 11, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, transition: "all 0.2s ease",
                    borderColor: section === s.id ? "var(--accent)" : "rgba(255,255,255,0.08)",
                    background: section === s.id ? "rgba(var(--accent-r),var(--accent-g),var(--accent-b),0.12)" : "rgba(255,255,255,0.03)",
                    color: section === s.id ? "var(--accent)" : "rgba(255,255,255,0.55)",
                  }}>
                  {s.icon}
                  <span>{s.label}</span>
                </button>
              ))}
            </div>

            <div style={{ padding: "16px 16px 40px", flex: 1 }}>
              {section === "theme" && (
                <div>
                  <p style={{ margin: "0 0 12px", color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em" }}>Color Presets</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    {themePresets.map(t => (
                      <button key={t.name} onClick={() => setTheme(prev => ({ ...prev, ...t }))}
                        style={{ padding: "10px 10px", borderRadius: 12, border: `2px solid ${theme.name === t.name ? t.accent : "rgba(255,255,255,0.08)"}`, background: t.bg, cursor: "pointer", textAlign: "left", transition: "all 0.2s ease" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                          <div style={{ width: 14, height: 14, borderRadius: "999px", background: t.accent }} />
                          <div style={{ width: 10, height: 10, borderRadius: "999px", background: t.accentSoft, opacity: 0.7 }} />
                          {theme.name === t.name && <Check size={12} color={t.accent} style={{ marginLeft: "auto" }} />}
                        </div>
                        <span style={{ color: "rgba(255,255,255,0.75)", fontSize: 11 }}>{t.name}</span>
                      </button>
                    ))}
                  </div>

                  <p style={{ margin: "20px 0 10px", color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em" }}>Custom Accent</p>
                  <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                    <input type="color" value={theme.accent} onChange={e => setTheme(p => ({ ...p, accent: e.target.value, name: "Custom" }))}
                      style={{ width: 48, height: 36, borderRadius: 10, border: "1px solid rgba(255,255,255,0.12)", background: "transparent", cursor: "pointer", padding: 2 }} />
                    <div style={{ flex: 1 }}>
                      <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", fontSize: 13 }}>Accent Color</p>
                      <p style={{ margin: 0, color: "rgba(255,255,255,0.35)", fontSize: 11 }}>{theme.accent}</p>
                    </div>
                  </div>

                  <p style={{ margin: "20px 0 10px", color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em" }}>Bakery Name</p>
                  <input
                    value={theme.brandName}
                    onChange={e => setTheme(p => ({ ...p, brandName: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "10px 14px", color: "white", fontSize: 15, outline: "none", boxSizing: "border-box" }}
                    placeholder="Sweet Bakery"
                  />

                  <p style={{ margin: "16px 0 10px", color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em" }}>Tagline</p>
                  <input
                    value={theme.tagline}
                    onChange={e => setTheme(p => ({ ...p, tagline: e.target.value }))}
                    style={{ width: "100%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "10px 14px", color: "white", fontSize: 13, outline: "none", boxSizing: "border-box" }}
                    placeholder="Chennai's Finest"
                  />
                </div>
              )}

              {section === "font" && (
                <div>
                  <p style={{ margin: "0 0 12px", color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em" }}>Display Font</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {fontOptions.map(f => (
                      <button key={f.name} onClick={() => setTheme(p => ({ ...p, font: f.value }))}
                        style={{ padding: "12px 14px", borderRadius: 12, border: `1px solid ${theme.font === f.value ? "var(--accent)" : "rgba(255,255,255,0.08)"}`, background: theme.font === f.value ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <span style={{ fontFamily: f.value, fontSize: 18, color: "white" }}>{f.name}</span>
                        {theme.font === f.value && <Check size={14} color="var(--accent)" />}
                      </button>
                    ))}
                  </div>

                  <p style={{ margin: "20px 0 10px", color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em" }}>Font Scale</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>A</span>
                    <input type="range" min="0.85" max="1.2" step="0.05" value={theme.fontScale}
                      onChange={e => setTheme(p => ({ ...p, fontScale: parseFloat(e.target.value) }))}
                      style={{ flex: 1, accentColor: "var(--accent)" }} />
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 18 }}>A</span>
                  </div>
                  <p style={{ margin: "6px 0 0", color: "rgba(255,255,255,0.35)", fontSize: 11, textAlign: "center" }}>{Math.round(theme.fontScale * 100)}%</p>
                </div>
              )}

              {section === "layout" && (
                <div>
                  <p style={{ margin: "0 0 12px", color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em" }}>Border Radius</p>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    {radiusOptions.map(r => (
                      <button key={r.name} onClick={() => setTheme(p => ({ ...p, radius: r.value }))}
                        style={{ padding: "12px 8px", border: `1px solid ${theme.radius === r.value ? "var(--accent)" : "rgba(255,255,255,0.08)"}`, background: theme.radius === r.value ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)", cursor: "pointer", borderRadius: r.value, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                        <div style={{ width: 32, height: 20, background: "var(--accent)", borderRadius: r.value, opacity: 0.7 }} />
                        <span style={{ color: "white", fontSize: 12 }}>{r.name}</span>
                      </button>
                    ))}
                  </div>

                  <p style={{ margin: "20px 0 10px", color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em" }}>Panel Blur</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>None</span>
                    <input type="range" min="0" max="24" step="4" value={theme.blur}
                      onChange={e => setTheme(p => ({ ...p, blur: parseInt(e.target.value) }))}
                      style={{ flex: 1, accentColor: "var(--accent)" }} />
                    <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 12 }}>Max</span>
                  </div>

                  <p style={{ margin: "20px 0 10px", color: "rgba(255,255,255,0.5)", fontSize: 12, textTransform: "uppercase", letterSpacing: "0.18em" }}>Animations</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 14 }}>Enable Motion</span>
                    <button onClick={() => setTheme(p => ({ ...p, animations: !p.animations }))}
                      style={{ width: 44, height: 24, borderRadius: 999, border: 0, cursor: "pointer", background: theme.animations ? "var(--accent)" : "rgba(255,255,255,0.15)", position: "relative", transition: "background 0.2s" }}>
                      <span style={{ position: "absolute", top: 2, left: theme.animations ? "calc(100% - 22px)" : 2, width: 20, height: 20, borderRadius: "999px", background: "white", transition: "left 0.2s", display: "block" }} />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Reset */}
            <div style={{ padding: "12px 16px 20px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
              <button onClick={() => setTheme(defaultTheme)}
                style={{ width: "100%", padding: "10px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.1)", background: "transparent", color: "rgba(255,255,255,0.6)", cursor: "pointer", fontSize: 13 }}>
                Reset to Default
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

// ─── DEFAULT THEME ────────────────────────────────────────────────────────────

const defaultTheme = {
  name: "Rose Dusk",
  accent: "#e8536a",
  accentSoft: "#f6b5c1",
  bg: "#140c09",
  bgSoft: "#1d120f",
  font: "Georgia, serif",
  fontScale: 1,
  radius: "28px",
  blur: 12,
  animations: true,
  brandName: "Sweet.",
  tagline: "Chennai's Finest Artisan Bakery",
};

// ─── MAIN APP ─────────────────────────────────────────────────────────────────

export default function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeMenu, setActiveMenu] = useState(menuItems[0]);
  const [tab, setTab] = useState("Quick Delivery");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [theme, setTheme] = useState(defaultTheme);
  const [addedId, setAddedId] = useState(null);
  const [menuFilter, setMenuFilter] = useState("All");
  const [hoveredGallery, setHoveredGallery] = useState(null);
  const [selectedGalleryItem, setSelectedGalleryItem] = useState(null);
  const [preloaderActive, setPreloaderActive] = useState(true);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  // CSS Variables
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty("--accent", theme.accent);
    root.style.setProperty("--accent-soft", theme.accentSoft);
    root.style.setProperty("--bg", theme.bg);
    root.style.setProperty("--bg-soft", theme.bgSoft);
    root.style.setProperty("--radius", theme.radius);
    root.style.setProperty("--blur", theme.blur + "px");
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setActiveSlide(p => (p + 1) % heroSlides.length), 5000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    document.body.style.overflow = (mobileOpen || cartOpen || selectedGalleryItem || preloaderActive) ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen, cartOpen, selectedGalleryItem, preloaderActive]);

  // Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis();
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const addToCart = useCallback((item) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === item.id);
      if (exists) return prev.map(i => i.id === item.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...item, qty: 1 }];
    });
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1200);
  }, []);

  const removeFromCart = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id));
  }, []);

  const changeQty = useCallback((id, delta) => {
    setCart(prev => {
      const item = prev.find(i => i.id === id);
      if (!item) return prev;
      if (item.qty + delta <= 0) return prev.filter(i => i.id !== id);
      return prev.map(i => i.id === id ? { ...i, qty: i.qty + delta } : i);
    });
  }, []);

  const scrollToSection = (id) => {
    setMobileOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const categories = ["All", ...new Set(menuItems.map(i => i.category))];
  const filteredMenu = menuFilter === "All" ? menuItems : menuItems.filter(i => i.category === menuFilter);

  const fs = (base) => `${base * theme.fontScale}px`;
  const repeatedMarquee = useMemo(() => [...Array(2)].flatMap(() => ["Custom Cakes", "Fast Delivery", "Signature Pastries", "Celebration Boxes", "Fresh Daily", "Chennai Bakery"]), []);

  const handleShare = async (item) => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: item.title,
          text: `Check out this amazing ${item.title} at ${theme.brandName}!`,
          url: window.location.href,
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      alert(`Copy this link to share: ${window.location.href}`);
    }
  };

  const panelStyle = {
    background: `linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))`,
    border: "1px solid rgba(255,255,255,0.08)",
    backdropFilter: `blur(var(--blur))`,
    boxShadow: "0 24px 70px rgba(0,0,0,0.28)",
  };

  return (
    <div style={{ position: "relative", fontFamily: "'Inter', ui-sans-serif, system-ui, sans-serif", background: `radial-gradient(circle at top right, rgba(232,83,106,0.12), transparent 28%), radial-gradient(circle at left center, rgba(255,255,255,0.04), transparent 20%), var(--bg)`, color: "white", minHeight: "100%", overflowX: "hidden" }}>
      <AnimatePresence>
        {preloaderActive && (
          <SakuraPreloader onSearchComplete={() => setPreloaderActive(false)} />
        )}
      </AnimatePresence>
      <style>{`
        :root {
          --accent: #e8536a; --accent-soft: #f6b5c1;
          --bg: #140c09; --bg-soft: #1d120f;
          --radius: 28px; --blur: 12px;
        }
        * { box-sizing: border-box; }
        html, body, #root { margin: 0; min-height: 100%; }
        body { overflow-x: hidden; }
        button, input { font: inherit; cursor: pointer; }
        img { display: block; max-width: 100%; }
        input { cursor: text; }
        @keyframes marquee { to { transform: translateX(-50%); } }
        @keyframes floatOrb { 0%,100% { transform: translateY(0px) scale(1); } 50% { transform: translateY(-25px) scale(1.08); } }
        @keyframes fadeInUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ping { 0% { transform: scale(1); opacity: 1; } 75%,100% { transform: scale(2); opacity: 0; } }
        input:focus { outline: none; border-color: var(--accent) !important; }
        input[type=range] { accent-color: var(--accent); }
        input[type=color] { cursor: pointer; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 4px; }
        @keyframes galleryMarquee { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        .gallery-track { display: flex; width: max-content; gap: 16px; animation: galleryMarquee 45s linear infinite; padding-right: 16px; }
        .gallery-track:hover { animation-play-state: paused; }
        @media (max-width: 768px) {
          .gallery-accordion { flex-direction: column !important; height: auto !important; min-height: 800px; }
          .gallery-accordion > .gallery-track { flex-direction: column !important; animation: none !important; width: 100% !important; padding: 0 !important; }
          .gallery-accordion > .gallery-track > div { min-height: 120px; width: 100% !important; }
        }
      `}</style>

      {/* Orbs */}
      <FloatingOrb style={{ width: 240, height: 240, background: theme.accent, top: "15%", right: -60, animation: "floatOrb 14s ease-in-out infinite" }} />
      <FloatingOrb style={{ width: 200, height: 200, background: "#ffffff", top: "58%", left: -80, animation: "floatOrb 14s ease-in-out infinite", animationDelay: "-5s" }} />
      <FloatingOrb style={{ width: 180, height: 180, background: theme.accentSoft, top: "78%", right: "18%", animation: "floatOrb 14s ease-in-out infinite", animationDelay: "-8s" }} />

      {/* Customizer */}
      <CustomizerPanel theme={theme} setTheme={setTheme} customizerOpen={customizerOpen} setCustomizerOpen={setCustomizerOpen} />

      {/* Mouse Particles Tracker */}
      <MouseTrail />

      {/* Cart Backdrop */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 190, background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }} />
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && <CartDrawer cart={cart} onClose={() => setCartOpen(false)} onRemove={removeFromCart} onQty={changeQty} theme={theme} />}
      </AnimatePresence>

      {/* Gallery Detail Modal */}
      <AnimatePresence>
        {selectedGalleryItem && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: "fixed", inset: 0, zIndex: 300, background: "rgba(0,0,0,0.9)", backdropFilter: "blur(12px)", display: "grid", placeItems: "center", padding: 20 }}
            onClick={() => setSelectedGalleryItem(null)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}
              style={{ background: "#1a110e", borderRadius: 32, overflow: "hidden", maxWidth: 900, width: "100%", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", border: "1px solid rgba(255,255,255,0.1)", position: "relative" }}
              onClick={e => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedGalleryItem(null)}
                style={{ position: "absolute", top: 20, right: 20, zIndex: 10, background: "rgba(255,255,255,0.1)", border: 0, color: "white", width: 40, height: 40, borderRadius: "50%", display: "grid", placeItems: "center" }}
              >
                <X size={20} />
              </button>
              
              <div style={{ height: "100%", minHeight: 400 }}>
                <img src={selectedGalleryItem.image} alt={selectedGalleryItem.title} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
              
              <div style={{ padding: 40, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <SectionTag label="Signature Creation" />
                <h2 style={{ fontFamily: theme.font, fontSize: 42, margin: "12px 0 20px", color: "white" }}>{selectedGalleryItem.title}</h2>
                <p style={{ color: "rgba(255,255,255,0.6)", lineHeight: 1.8, fontSize: 16, marginBottom: 30 }}>
                  This exquisite dessert is a masterpiece of artisan baking. Hand-crafted using century-old techniques and the finest sustainably sourced ingredients. A perfect balance of textures and flavors that define our commitment to culinary excellence.
                </p>
                <div style={{ display: "flex", gap: 12 }}>
                  <button 
                    onClick={() => { addToCart({ id: 'custom-' + Date.now(), name: selectedGalleryItem.title, price: 499, image: selectedGalleryItem.image }); setSelectedGalleryItem(null); }}
                    style={{ flex: 1, padding: "16px", borderRadius: 999, background: "var(--accent)", color: "white", border: 0, fontWeight: 600, fontSize: 15 }}
                  >
                    Add to Order · ₹499
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* NAVBAR */}
      <header style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "20px clamp(18px, 4vw, 42px)",
        transition: "all 0.35s ease",
        ...(scrolled ? {
          background: "rgba(20,12,9,0.82)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          boxShadow: "0 8px 40px rgba(0,0,0,0.22)",
        } : {}),
      }}>
        <button onClick={() => scrollToSection("home")} style={{ background: "transparent", border: 0, color: "white", fontSize: "clamp(26px, 2.6vw, 36px)", fontFamily: theme.font, letterSpacing: "0.02em", padding: 0 }}>
          {theme.brandName.replace(".", "")}<span style={{ color: "var(--accent)" }}>.</span>
        </button>

        <nav style={{ display: "flex", gap: 26 }}>
          {[["Home","home"],["Menu","menu"],["Story","story"],["Gallery","gallery"],["Order","order"]].map(([l, id]) => (
            <button key={id} onClick={() => scrollToSection(id)}
              style={{ background: "transparent", border: 0, color: "rgba(255,255,255,0.78)", transition: "color 0.2s", fontSize: 14 }}
              onMouseEnter={e => e.target.style.color = "#fff"}
              onMouseLeave={e => e.target.style.color = "rgba(255,255,255,0.78)"}>
              {l}
            </button>
          ))}
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          {/* Cart Button */}
          <button onClick={() => setCartOpen(true)}
            style={{ position: "relative", width: 44, height: 44, borderRadius: "999px", border: "1px solid rgba(255,255,255,0.14)", background: "rgba(255,255,255,0.04)", color: "white", display: "grid", placeItems: "center", transition: "all 0.25s ease" }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.35)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.borderColor = "rgba(255,255,255,0.14)"; }}>
            <ShoppingCart size={16} />
            {cartCount > 0 && (
              <span style={{ position: "absolute", top: -4, right: -4, background: "var(--accent)", color: "white", borderRadius: "999px", width: 20, height: 20, fontSize: 10, fontWeight: 700, display: "grid", placeItems: "center", border: "2px solid var(--bg)" }}>
                {cartCount}
              </span>
            )}
          </button>

          <button onClick={() => scrollToSection("order")}
            style={{ borderRadius: "999px", border: 0, padding: "12px 20px", background: "linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent), black 15%))", color: "white", fontWeight: 600, display: "flex", alignItems: "center", gap: 8, fontSize: 14, boxShadow: "0 8px 28px rgba(0,0,0,0.2)", transition: "transform 0.2s ease" }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = ""}>
            Order Now
          </button>

          <button onClick={() => setMobileOpen(s => !s)}
            style={{ display: "none", width: 44, height: 44, borderRadius: "999px", border: "1px solid rgba(255,255,255,0.14)", background: "rgba(255,255,255,0.04)", color: "white", placeItems: "center" }}
            className="mobile-only">
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* CART MINI PREVIEW (floating bottom) */}
      <AnimatePresence>
        {cartCount > 0 && !cartOpen && (
          <motion.button
            initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }}
            onClick={() => setCartOpen(true)}
            style={{
              position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)",
              zIndex: 80, border: 0, borderRadius: "999px",
              background: "linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent), black 20%))",
              color: "white", padding: "14px 28px",
              display: "flex", alignItems: "center", gap: 14,
              boxShadow: "0 20px 60px rgba(0,0,0,0.4)",
              cursor: "pointer", fontFamily: "inherit",
            }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <ShoppingCart size={18} />
              <span style={{ fontWeight: 600, fontSize: 15 }}>{cartCount} item{cartCount > 1 ? "s" : ""}</span>
            </div>
            <div style={{ width: 1, height: 20, background: "rgba(255,255,255,0.3)" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontFamily: theme.font, fontSize: 18 }}>₹{cartTotal}</span>
              <ArrowRight size={16} />
            </div>
          </motion.button>
        )}
      </AnimatePresence>

      <main>
        {/* HERO */}
        <section id="home" style={{ position: "relative", minHeight: "100vh", display: "grid", alignItems: "center", overflow: "hidden" }}>
          <AnimatePresence mode="wait">
            <motion.div key={activeSlide}
              style={{ position: "absolute", inset: 0, backgroundImage: `url(${heroSlides[activeSlide].image})`, backgroundSize: "cover", backgroundPosition: "center" }}
              initial={{ opacity: 0, scale: 1.06 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.9 }} />
          </AnimatePresence>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(100deg, rgba(20,12,9,0.9) 5%, rgba(20,12,9,0.6) 50%, rgba(20,12,9,0.25) 100%)" }} />

          <div style={{ position: "relative", zIndex: 2, width: "min(1200px, calc(100% - 32px))", margin: "0 auto", paddingTop: 130, paddingBottom: 110, maxWidth: 760 }}>
            <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <SectionTag label={`${theme.brandName.replace(".", "")} · ${theme.tagline}`} />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
              style={{ fontFamily: theme.font, lineHeight: 1.02, margin: "0 0 22px", fontWeight: 400, fontSize: `clamp(${fs(44)}, 8vw, ${fs(86)})` }}>
              {heroSlides[activeSlide].title.split(" ").slice(0, -1).join(" ")}{" "}
              <em style={{ color: "var(--accent-soft)", fontStyle: "italic" }}>{heroSlides[activeSlide].title.split(" ").slice(-1)}</em>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}
              style={{ fontSize: "clamp(15px, 2vw, 18px)", lineHeight: 1.85, color: "rgba(255,255,255,0.68)", maxWidth: 560, margin: "0 0 34px" }}>
              {heroSlides[activeSlide].subtitle}
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }}
              style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <button onClick={() => scrollToSection("menu")}
                style={{ borderRadius: "999px", border: 0, padding: "16px 28px", background: "linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent), black 15%))", color: "white", fontWeight: 600, display: "flex", alignItems: "center", gap: 10, fontSize: 16, boxShadow: "0 16px 40px rgba(0,0,0,0.3)", transition: "transform 0.2s" }}
                onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                onMouseLeave={e => e.currentTarget.style.transform = ""}>
                Explore Menu <ArrowRight size={16} />
              </button>
              <button onClick={() => scrollToSection("story")}
                style={{ background: "transparent", border: 0, color: "white", display: "inline-flex", alignItems: "center", gap: 12, fontSize: 15 }}>
                <span style={{ width: 48, height: 48, borderRadius: "999px", border: "1px solid rgba(255,255,255,0.22)", display: "grid", placeItems: "center", background: "rgba(255,255,255,0.05)" }}>
                  <Play size={14} fill="currentColor" />
                </span>
                Watch Our Story
              </button>
            </motion.div>
          </div>

          {/* Hero Bottom */}
          <div style={{ position: "absolute", left: "50%", transform: "translateX(-50%)", bottom: 32, zIndex: 2, width: "min(1200px, calc(100% - 32px))", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ color: "rgba(255,255,255,0.6)", letterSpacing: "0.25em" }}>
              <span style={{ color: "white", fontSize: 28, letterSpacing: "0.04em" }}>0{activeSlide + 1}</span> / 03
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <button onClick={() => setActiveSlide(s => (s - 1 + heroSlides.length) % heroSlides.length)}
                style={{ width: 42, height: 42, borderRadius: "999px", border: "1px solid rgba(255,255,255,0.14)", background: "rgba(255,255,255,0.08)", color: "white", display: "grid", placeItems: "center" }}>
                <ChevronLeft size={18} />
              </button>
              <div style={{ display: "flex", gap: 8 }}>
                {heroSlides.map((_, i) => (
                  <button key={i} onClick={() => setActiveSlide(i)}
                    style={{ width: i === activeSlide ? 42 : 22, height: 4, borderRadius: "999px", border: 0, background: i === activeSlide ? "var(--accent)" : "rgba(255,255,255,0.28)", transition: "all 0.35s ease" }} />
                ))}
              </div>
              <button onClick={() => setActiveSlide(s => (s + 1) % heroSlides.length)}
                style={{ width: 42, height: 42, borderRadius: "999px", border: "1px solid rgba(255,255,255,0.14)", background: "rgba(255,255,255,0.08)", color: "white", display: "grid", placeItems: "center" }}>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div style={{ overflow: "hidden", borderTop: "1px solid rgba(255,255,255,0.08)", borderBottom: "1px solid rgba(255,255,255,0.08)", background: "linear-gradient(90deg, rgba(232,83,106,0.1), rgba(255,255,255,0.02), rgba(232,83,106,0.1))" }}>
          <div style={{ display: "flex", gap: 34, padding: "18px 0", whiteSpace: "nowrap", width: "max-content", animation: "marquee 24s linear infinite" }}>
            {repeatedMarquee.map((item, i) => (
              <span key={i} style={{ fontFamily: theme.font, fontSize: 20, color: "rgba(255,255,255,0.88)", paddingRight: 28, position: "relative" }}>
                {item} <span style={{ opacity: 0.45 }}>✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* MENU SECTION */}
        <section id="menu" style={{ padding: "110px 0", position: "relative", overflow: "hidden" }}>
          <div style={{ width: "min(1200px, calc(100% - 32px))", margin: "0 auto" }}>
            {/* Header */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 20 }}>
              <div>
                <SectionTag label="Signature Selection" />
                <h2 style={{ fontFamily: theme.font, fontSize: `clamp(${fs(36)}, 5.5vw, ${fs(64)})`, margin: 0, fontWeight: 400, lineHeight: 1.05 }}>
                  Our <em style={{ color: "var(--accent-soft)", fontStyle: "italic" }}>Curated</em> Menu
                </h2>
              </div>
              {/* Category Filter */}
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {categories.map(cat => (
                  <button key={cat} onClick={() => setMenuFilter(cat)}
                    style={{ padding: "8px 16px", borderRadius: "999px", border: `1px solid ${menuFilter === cat ? "var(--accent)" : "rgba(255,255,255,0.12)"}`, background: menuFilter === cat ? "var(--accent)" : "rgba(255,255,255,0.04)", color: "white", fontSize: 13, transition: "all 0.2s ease" }}>
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Menu Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 20 }}>
              {filteredMenu.map(item => {
                const inCart = cart.find(c => c.id === item.id);
                const isAdded = addedId === item.id;
                return (
                  <motion.div key={item.id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    style={{ ...panelStyle, borderRadius: "var(--radius)", overflow: "hidden", position: "relative" }}
                    whileHover={{ y: -6 }} transition={{ duration: 0.25 }}>
                    {/* Image */}
                    <div style={{ position: "relative", height: 200, overflow: "hidden" }}>
                      <img src={item.image} alt={item.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.4s ease" }}
                        onMouseEnter={e => e.target.style.transform = "scale(1.06)"}
                        onMouseLeave={e => e.target.style.transform = ""} />
                      {item.badge && (
                        <span style={{ position: "absolute", top: 14, left: 14, background: "var(--accent)", color: "white", padding: "4px 12px", borderRadius: "999px", fontSize: 11, fontWeight: 600 }}>
                          {item.badge}
                        </span>
                      )}
                      <span style={{ position: "absolute", top: 14, right: 14, background: "rgba(0,0,0,0.5)", color: "rgba(255,255,255,0.7)", padding: "4px 10px", borderRadius: "999px", fontSize: 11, backdropFilter: "blur(8px)" }}>
                        {item.category}
                      </span>
                    </div>
                    {/* Content */}
                    <div style={{ padding: "20px 22px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 12, marginBottom: 8 }}>
                        <h3 style={{ margin: 0, fontFamily: theme.font, fontSize: fs(20), fontWeight: 400, color: "white" }}>{item.name}</h3>
                        <span style={{ fontFamily: theme.font, fontSize: fs(22), color: "var(--accent)", flexShrink: 0 }}>₹{item.price}</span>
                      </div>
                      <p style={{ margin: "0 0 18px", color: "rgba(255,255,255,0.58)", fontSize: 14, lineHeight: 1.7 }}>{item.desc}</p>
                      <div style={{ display: "flex", gap: 10 }}>
                        {inCart ? (
                          <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "space-between", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "999px", padding: "6px 8px" }}>
                            <button onClick={() => changeQty(item.id, -1)}
                              style={{ width: 32, height: 32, borderRadius: "999px", border: 0, background: "rgba(255,255,255,0.1)", color: "white", display: "grid", placeItems: "center" }}>
                              <Minus size={14} />
                            </button>
                            <span style={{ color: "white", fontWeight: 600, fontSize: 15 }}>{inCart.qty}</span>
                            <button onClick={() => changeQty(item.id, 1)}
                              style={{ width: 32, height: 32, borderRadius: "999px", border: 0, background: "var(--accent)", color: "white", display: "grid", placeItems: "center" }}>
                              <Plus size={14} />
                            </button>
                          </div>
                        ) : (
                          <button onClick={() => addToCart(item)}
                            style={{ flex: 1, padding: "12px", borderRadius: "999px", border: 0, background: isAdded ? "rgba(255,255,255,0.12)" : "linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent), black 15%))", color: "white", fontWeight: 600, fontSize: 14, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.2s ease" }}>
                            {isAdded ? <><Check size={16} /> Added!</> : <><Plus size={16} /> Add to Cart</>}
                          </button>
                        )}
                        <button
                          style={{ width: 44, height: 44, borderRadius: "999px", border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.04)", color: "rgba(255,255,255,0.6)", display: "grid", placeItems: "center" }}>
                          <Heart size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* STORY SECTION */}
        <section id="story" style={{ padding: "110px 0", background: "#f6ede3" }}>
          <div style={{ width: "min(1200px, calc(100% - 32px))", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <SectionTag label="Sweet Tradition" dark />
              <h2 style={{ fontFamily: theme.font, fontSize: `clamp(${fs(36)}, 5vw, ${fs(60)})`, margin: "0 0 22px", fontWeight: 400, color: "#1d120f", lineHeight: 1.05 }}>
                Our <em style={{ color: "#c26b52", fontStyle: "italic" }}>Delicious</em> Story
              </h2>
              <p style={{ fontSize: 16, lineHeight: 1.9, color: "#7a6255", margin: "0 0 32px" }}>
                Every sweet at our bakery is a labour of love — crafted from premium ingredients, perfected over decades, and delivered fresh every morning. Our passion for artisan baking began in a small Chennai kitchen, and it has grown into a beloved local tradition.
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14 }}>
                {stats.map(stat => (
                  <div key={stat.label} style={{ background: "rgba(255,255,255,0.72)", border: "1px solid rgba(29,18,15,0.08)", borderRadius: 22, padding: "22px 16px", textAlign: "center" }}>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>{stat.icon}</div>
                    <h3 style={{ margin: "0 0 4px", fontSize: fs(28), color: "#1d120f", fontFamily: theme.font, fontWeight: 400 }}>{stat.value}</h3>
                    <p style={{ margin: 0, color: "#8d5f52", fontSize: 13 }}>{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div style={{ position: "relative", padding: "24px 24px 80px 0" }}>
              <div style={{ position: "absolute", top: 0, left: -8, zIndex: 2, maxWidth: 260, background: "linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent), black 15%))", color: "white", padding: "18px 20px", borderRadius: 22, boxShadow: "0 18px 45px rgba(0,0,0,0.2)", fontFamily: theme.font, fontStyle: "italic", lineHeight: 1.6 }}>
                "Every sweet tells a story of love and craftsmanship."
              </div>
              <img src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=1200&q=80" alt="Bakery story" style={{ width: "100%", borderRadius: 28, boxShadow: "0 26px 60px rgba(33,20,16,0.18)" }} />
              <img src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=600&q=80" alt="Dessert" style={{ position: "absolute", right: -8, bottom: 0, width: "34%", minWidth: 130, borderRadius: 24, border: "8px solid #f6ede3", boxShadow: "0 18px 44px rgba(33,20,16,0.16)" }} />
            </div>
          </div>
        </section>

        {/* EXPANDING ACCORDION GALLERY */}
        <section id="gallery" style={{ padding: "140px 0", background: "var(--bg-soft)", position: "relative", overflow: "hidden" }}>
          {/* Subtle Background glow */}
          <div style={{ position: "absolute", top: "20%", left: "10%", width: "40vw", height: "40vw", background: "var(--accent)", filter: "blur(140px)", opacity: 0.08, borderRadius: "50%", pointerEvents: "none" }} />
          
          <div style={{ width: "min(1320px, calc(100% - 32px))", margin: "0 auto", position: "relative", zIndex: 2 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 60, flexWrap: "wrap", gap: 32 }}>
              <div>
                <SectionTag label="Freshly Captured" />
                <h2 style={{ fontFamily: theme.font, fontSize: `clamp(40px, 6vw, 72px)`, margin: "12px 0 0", fontWeight: 400, color: "white", lineHeight: 1.05 }}>
                  Masterpiece <em style={{ color: "var(--accent-soft)", fontStyle: "italic", fontWeight: 500 }}>Gallery</em>
                </h2>
              </div>
              <p style={{ maxWidth: 420, color: "rgba(255,255,255,0.65)", fontSize: 16, lineHeight: 1.8, margin: 0 }}>
                A visual journey through our artisan kitchen. Every creation is crafted with precision, passion, and the finest ingredients.
              </p>
            </div>

            <div style={{ 
              overflow: "hidden", 
              height: "65vh", 
              minHeight: 500, 
              maxHeight: 700,
              width: "100%",
              WebkitMaskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)",
              maskImage: "linear-gradient(to right, transparent, black 5%, black 95%, transparent)"
            }} className="gallery-accordion">
              <div className="gallery-track" style={{ height: "100%" }}>
                {gallery.concat(gallery).map((img, index) => {
                  const origIdx = index % gallery.length;
                  const isHovered = hoveredGallery === index;
                  const anyHovered = hoveredGallery !== null;
                  const titles = ["Golden Croissant", "Flourless Chocolate Tart", "Pistachio Kouign-Amann", "Raspberry Rose Éclair", "Salted Caramel Brioche", "Vanilla Bean Mille-Feuille"];
                  return (
                    <motion.div
                      key={index}
                      onMouseEnter={() => setHoveredGallery(index)}
                      onMouseLeave={() => setHoveredGallery(null)}
                      style={{
                        position: "relative",
                        borderRadius: "var(--radius)",
                        overflow: "hidden",
                        cursor: "pointer",
                        boxShadow: isHovered ? "0 20px 50px rgba(0,0,0,0.5)" : "none",
                        border: "1px solid rgba(255,255,255,0.08)",
                        height: "100%",
                      }}
                      initial={{ width: 320 }}
                      animate={{
                        width: !anyHovered ? 320 : (isHovered ? 520 : 240)
                      }}
                      transition={{ type: "spring", damping: 28, stiffness: 220 }}
                    >
                      <img src={img} alt={`Gallery ${origIdx}`} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.8s cubic-bezier(0.4, 0, 0.2, 1)", transform: isHovered ? "scale(1.05)" : "scale(1)" }} />
                    <div style={{ 
                      position: "absolute", inset: 0, 
                      background: isHovered ? "linear-gradient(180deg, transparent 30%, rgba(0,0,0,0.85) 100%)" : "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.5) 100%)",
                      transition: "background 0.5s" 
                    }} />
                    
                    {/* Content inside the accordion item */}
                    <motion.div 
                      style={{ position: "absolute", bottom: 0, left: 0, right: 0, padding: "32px 24px", color: "white", display: "flex", flexDirection: "column", justifyContent: "flex-end" }}
                      animate={{ opacity: hoveredGallery === null ? 1 : (isHovered ? 1 : 0) }}
                      transition={{ duration: 0.3 }}
                    >
                      <div style={{ 
                        opacity: isHovered ? 1 : 0, 
                        transform: isHovered ? "translateY(0)" : "translateY(10px)", 
                        transition: "all 0.4s ease 0.1s",
                        fontSize: 11, 
                        letterSpacing: "0.2em", 
                        color: "var(--accent)", 
                        marginBottom: 10, 
                        fontWeight: 600, 
                        textTransform: "uppercase" 
                      }}>
                        Signature Series
                      </div>
                      
                      <h3 style={{ 
                        margin: 0, 
                        fontFamily: theme.font, 
                        fontSize: "clamp(20px, 3vw, 32px)", 
                        fontWeight: 400, 
                        lineHeight: 1.2,
                        whiteSpace: isHovered ? "normal" : "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        transform: isHovered ? "translateY(0)" : "translateY(5px)",
                        transition: "all 0.4s ease"
                      }}>
                        {titles[origIdx] || "Artisan Dessert"}
                      </h3>
                      
                      <div style={{ 
                        display: "grid", 
                        gridTemplateRows: isHovered ? "1fr" : "0fr", 
                        transition: "grid-template-rows 0.4s ease" 
                      }}>
                        <div style={{ overflow: "hidden" }}>
                          <p style={{ margin: "14px 0 0", fontSize: 15, color: "rgba(255,255,255,0.7)", lineHeight: 1.6, maxWidth: 320, opacity: isHovered ? 1 : 0, transition: "opacity 0.4s ease 0.2s" }}>
                            Handcrafted with love using the finest ingredients. A moment of pure visual and tasteful indulgence.
                          </p>
                          <div style={{ marginTop: 24, display: "flex", gap: 12, opacity: isHovered ? 1 : 0, transition: "opacity 0.4s ease 0.3s" }}>
                             <button 
                               onClick={(e) => { e.stopPropagation(); setSelectedGalleryItem({ image: img, title: titles[origIdx] }); }}
                               style={{ padding: "10px 20px", borderRadius: "999px", background: "white", color: "black", border: "none", fontSize: 13, fontWeight: 600 }}>
                               Explore
                             </button>
                             <button 
                               onClick={(e) => { e.stopPropagation(); handleShare({ title: titles[origIdx] }); }}
                               style={{ padding: "10px 20px", borderRadius: "999px", background: "rgba(255,255,255,0.15)", color: "white", border: "1px solid rgba(255,255,255,0.2)", fontSize: 13, fontWeight: 600, backdropFilter: "blur(8px)" }}>
                               Share
                             </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                )
              })}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section style={{ padding: "140px 0", background: "#0d0807", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", bottom: -100, right: -100, width: 400, height: 400, background: "var(--accent)", filter: "blur(180px)", opacity: 0.1, borderRadius: "50%" }} />
          
          <div style={{ width: "min(1200px, calc(100% - 32px))", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: 80 }}>
              <SectionTag label="Customer Stories" />
              <h2 style={{ fontFamily: theme.font, fontSize: `clamp(40px, 6vw, 72px)`, margin: "12px 0 0", fontWeight: 400, color: "white", lineHeight: 1.05 }}>
                Voices of <em style={{ color: "var(--accent-soft)", fontStyle: "italic", fontWeight: 500 }}>Delight</em>
              </h2>
            </div>
            
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: 32 }}>
              {testimonials.map((t, idx) => (
                <motion.div 
                  key={t.name} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  style={{ ...panelStyle, borderRadius: "var(--radius)", padding: 42, position: "relative" }}
                >
                  <div style={{ position: "absolute", top: 40, right: 40, opacity: 0.1, fontSize: 80, fontFamily: "serif", lineHeight: 1 }}>“</div>
                  <div style={{ color: "#ffd57c", marginBottom: 24, display: "flex", gap: 4 }}>
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="#ffd57c" />)}
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.8)", lineHeight: 1.8, margin: "0 0 32px", fontSize: 18, fontStyle: "italic", fontFamily: theme.font }}>
                    "{t.text}"
                  </p>
                  <div style={{ display: "flex", gap: 16, alignItems: "center", borderTop: "1px solid rgba(255,255,255,0.06)", paddingTop: 32 }}>
                    <div style={{ width: 60, height: 60, borderRadius: "50%", padding: 3, background: "linear-gradient(135deg, var(--accent), transparent)" }}>
                      <img src={t.image} alt={t.name} style={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
                    </div>
                    <div>
                      <h4 style={{ margin: "0 0 4px", fontSize: 18, fontFamily: theme.font, fontWeight: 400, color: "white" }}>{t.name}</h4>
                      <span style={{ color: "var(--accent-soft)", fontSize: 13, textTransform: "uppercase", letterSpacing: "0.1em", fontWeight: 600 }}>{t.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ORDER SECTION */}
        <section id="order" style={{ padding: "110px 0" }}>
          <div style={{ width: "min(1200px, calc(100% - 32px))", margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
            <div>
              <SectionTag label="Fast Delivery" />
              <h2 style={{ fontFamily: theme.font, fontSize: `clamp(${fs(36)}, 5vw, ${fs(60)})`, margin: "0 0 18px", fontWeight: 400, lineHeight: 1.05 }}>
                Quick <em style={{ color: "var(--accent-soft)", fontStyle: "italic" }}>Order</em>
              </h2>
              <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 16, lineHeight: 1.85, margin: "0 0 26px" }}>
                Place your order in seconds. We'll deliver fresh to your door in under 15 minutes.
              </p>

              {/* Cart Summary if items */}
              {cart.length > 0 && (
                <div style={{ ...panelStyle, borderRadius: 20, padding: "18px 20px", marginBottom: 22 }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                    <p style={{ margin: 0, color: "rgba(255,255,255,0.7)", fontSize: 13 }}>Order Summary ({cartCount} items)</p>
                    <button onClick={() => setCartOpen(true)} style={{ background: "transparent", border: 0, color: "var(--accent)", fontSize: 12, padding: 0 }}>Edit</button>
                  </div>
                  {cart.slice(0, 3).map(item => (
                    <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{ color: "rgba(255,255,255,0.65)", fontSize: 14 }}>{item.name} × {item.qty}</span>
                      <span style={{ color: "white", fontSize: 14 }}>₹{item.price * item.qty}</span>
                    </div>
                  ))}
                  {cart.length > 3 && <p style={{ margin: "4px 0 0", color: "rgba(255,255,255,0.4)", fontSize: 12 }}>+{cart.length - 3} more items</p>}
                  <div style={{ height: 1, background: "rgba(255,255,255,0.08)", margin: "12px 0" }} />
                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <span style={{ color: "white", fontWeight: 600 }}>Total</span>
                    <span style={{ fontFamily: theme.font, fontSize: 20, color: "var(--accent)" }}>₹{cartTotal}</span>
                  </div>
                </div>
              )}

              <div style={{ display: "inline-flex", gap: 6, padding: 6, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "999px", marginBottom: 22 }}>
                {["Quick Delivery", "Have Account"].map(t => (
                  <button key={t} onClick={() => setTab(t)}
                    style={{ border: 0, borderRadius: "999px", padding: "10px 18px", background: tab === t ? "var(--accent)" : "transparent", color: tab === t ? "white" : "rgba(255,255,255,0.55)", transition: "all 0.2s", fontSize: 14 }}>
                    {t}
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {["Street Address", "Apartment / Suite"].map(ph => (
                  <input key={ph} placeholder={ph} style={{ width: "100%", borderRadius: 16, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.05)", color: "white", padding: "15px 18px" }} />
                ))}
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                  {["City", "State", "Zip Code"].map(ph => (
                    <input key={ph} placeholder={ph} style={{ borderRadius: 16, border: "1px solid rgba(255,255,255,0.12)", background: "rgba(255,255,255,0.05)", color: "white", padding: "15px 14px" }} />
                  ))}
                </div>
                <button style={{ padding: "16px", borderRadius: "var(--radius)", border: 0, background: "linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent), black 15%))", color: "white", fontSize: 16, fontWeight: 600, boxShadow: "0 16px 40px rgba(0,0,0,0.25)", transition: "transform 0.2s" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = ""}>
                  Make Your Order {cartTotal > 0 && `· ₹${cartTotal}`}
                </button>
              </div>
              <p style={{ display: "flex", alignItems: "center", gap: 8, color: "rgba(255,255,255,0.55)", marginTop: 14, fontSize: 13 }}>
                <ShieldCheck size={14} color="var(--accent)" /> Secure checkout · Free delivery over ₹499 · 15-min guarantee
              </p>
            </div>

            <div style={{ position: "relative", minHeight: 580, borderRadius: "var(--radius)", overflow: "hidden", boxShadow: "0 24px 70px rgba(0,0,0,0.28)" }}>
              <img src="https://images.unsplash.com/photo-1695568181363-af5c78f4d059?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NTJ8fHN3ZWV0c3xlbnwwfHwwfHx8MA%3D%3D" alt="Delivery" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              <div style={{ position: "absolute", left: 24, bottom: 24, display: "flex", alignItems: "center", gap: 12, padding: "16px 18px", borderRadius: 22, background: "linear-gradient(135deg, var(--accent), color-mix(in srgb, var(--accent), black 15%))", boxShadow: "0 20px 50px rgba(0,0,0,0.35)" }}>
                <Clock3 size={20} />
                <div >
                  <p style={{ margin: 0, fontSize: 12, opacity: 0.84 }}>Average Delivery</p>
                  <h4 style={{ margin: 0, fontSize: 24, fontFamily: theme.font, fontWeight: 400 }}>12 Minutes</h4>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer style={{ padding: "80px 0 28px", background: "#0d0706", borderTop: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ width: "min(1200px, calc(100% - 32px))", margin: "0 auto", display: "grid", gridTemplateColumns: "1.2fr 0.8fr 0.8fr 1fr", gap: 28 }}>
          <div>
            <div style={{ fontFamily: theme.font, fontSize: 32, color: "white", marginBottom: 12 }}>
              {theme.brandName.replace(".", "")}<span style={{ color: "var(--accent)" }}>.</span>
            </div>
            <p style={{ color: "rgba(255,255,255,0.55)", lineHeight: 1.8, maxWidth: 280, fontSize: 14 }}>
              Handcrafted with love in Chennai. Fresh cakes, beautiful pastries, and moments worth celebrating.
            </p>
            <div style={{ display: "flex", gap: 10, marginTop: 18 }}>
              {[Globe, Mail, Star].map((Icon, i) => (
                <button key={i} style={{ width: 40, height: 40, borderRadius: "999px", border: "1px solid rgba(255,255,255,0.14)", background: "rgba(255,255,255,0.04)", color: "white", display: "grid", placeItems: "center" }}>
                  <Icon size={15} />
                </button>
              ))}
            </div>
          </div>
          {[
            { title: "Navigate", items: [["Home","home"],["Menu","menu"],["Gallery","gallery"],["Story","story"]] },
            { title: "Services", items: [["Home Delivery"], ["Custom Cakes"], ["Catering"], ["Gift Boxes"]] },
          ].map(col => (
            <div key={col.title}>
              <h5 style={{ margin: "0 0 16px", fontSize: 14, color: "white", letterSpacing: "0.05em" }}>{col.title}</h5>
              {col.items.map(([label, id]) => (
                <div key={label} style={{ marginBottom: 10 }}>
                  {id ? (
                    <button onClick={() => scrollToSection(id)} style={{ background: "transparent", border: 0, color: "rgba(255,255,255,0.6)", padding: 0, fontSize: 14 }}>{label}</button>
                  ) : (
                    <span style={{ color: "rgba(255,255,255,0.6)", display: "block", fontSize: 14 }}>{label}</span>
                  )}
                </div>
              ))}
            </div>
          ))}
          <div>
            <h5 style={{ margin: "0 0 16px", fontSize: 14, color: "white" }}>Contact</h5>
            {[
              [<MapPin size={13} />, "Sriperumbudur, Chennai"],
              [null, "+91 00000 00000"],
              [null, "hello@sweetbakery.in"],
              [null, "Daily 7am – 10pm"],
            ].map(([icon, text], i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10, color: "rgba(255,255,255,0.6)", fontSize: 14 }}>
                {icon} {text}
              </div>
            ))}
          </div>
        </div>
        <div style={{ width: "min(1200px, calc(100% - 32px))", margin: "36px auto 0", borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 22, display: "flex", justifyContent: "space-between", color: "rgba(255,255,255,0.4)", fontSize: 13 }}>
          <span>© 2026 {theme.brandName.replace(".", "")} Bakery Chennai. All rights reserved.</span>
          <span>Made with ♥ and smooth scroll.</span>
        </div>
      </footer>
    </div>
  );
}