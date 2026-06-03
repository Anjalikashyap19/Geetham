import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight, Search } from "lucide-react";

const heroImage =
  "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=2200&q=85";

const cardsData = [
  {
    title: "Shinjuku Gyo-en",
    subtitle: "Tokyo Prefecture",
    image:
      "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=700&h=900&q=90",
  },
  {
    title: "Yoyogi Gyo-en",
    subtitle: "Tokyo Prefecture",
    image:
      "https://images.unsplash.com/photo-1542051841857-5f90071e7989?auto=format&fit=crop&w=700&h=900&q=90",
  },
  {
    title: "Ueno Park",
    subtitle: "Tokyo Prefecture",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=700&h=900&q=90",
  },
  {
    title: "Meguro River",
    subtitle: "Tokyo Prefecture",
    image:
      "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=700&h=900&q=90",
  },
];

const recommendations = ["Stay House", "Restaurant", "Attraction", "Shop"];

export default function SakuraPreloader({ onSearchComplete }) {
  const [searchText, setSearchText] = useState("");
  const [showRipple, setShowRipple] = useState(false);
  const [activeCard, setActiveCard] = useState(0);
  const visibleCards = [activeCard, (activeCard + 1) % cardsData.length].map((index) => ({
    ...cardsData[index],
    index,
  }));

  useEffect(() => {
    const fontLink = document.createElement("link");
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&family=Noto+Sans+JP:wght@500;700&display=swap";
    fontLink.rel = "stylesheet";
    document.head.appendChild(fontLink);

    const styleSheet = document.createElement("style");
    styleSheet.type = "text/css";
    styleSheet.innerText = `
      @keyframes sakuraCursorBlink {
        0%, 100% { opacity: 1; }
        50% { opacity: 0; }
      }

      .sakura-cursor {
        animation: sakuraCursorBlink 0.9s infinite;
      }

      .sakura-glass {
        background: rgba(255, 255, 255, 0.22);
        border: 1px solid rgba(255, 255, 255, 0.62);
        box-shadow: 0 18px 44px rgba(0, 0, 0, 0.28);
        backdrop-filter: blur(18px) saturate(120%);
        -webkit-backdrop-filter: blur(18px) saturate(120%);
      }

      .sakura-card-caption {
        background: linear-gradient(180deg, rgba(255,255,255,0.18), rgba(67,58,54,0.58));
        backdrop-filter: blur(14px);
        -webkit-backdrop-filter: blur(14px);
      }

      .sakura-skip {
        position: absolute;
        top: 22px;
        right: 28px;
        z-index: 5;
        width: 42px;
        height: 42px;
        border-radius: 999px;
        border: 1px solid rgba(255,255,255,0.55);
        background: rgba(255,255,255,0.12);
        color: white;
        font-size: 11px;
        font-weight: 700;
        cursor: pointer;
        backdrop-filter: blur(12px);
      }

      .sakura-recommendation:hover,
      .sakura-location-card:hover {
        transform: translateY(-4px);
        border-color: rgba(255,255,255,0.86);
      }

      @media (max-width: 1060px) {
        .sakura-stage {
          grid-template-columns: 1fr !important;
          align-content: start !important;
          gap: 22px !important;
          padding-top: 62px !important;
        }

        .sakura-copy {
          padding-top: 0 !important;
        }

        .sakura-featured {
          justify-self: start !important;
          width: min(100%, 620px) !important;
        }

        .sakura-title {
          font-size: clamp(54px, 12vw, 92px) !important;
        }

        .sakura-recommendations {
          grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
        }
      }

      @media (max-width: 640px) {
        .sakura-root {
          padding: 24px 18px !important;
          overflow-y: auto !important;
        }

        .sakura-stage {
          padding-top: 58px !important;
          gap: 18px !important;
        }

        .sakura-title {
          font-size: clamp(48px, 18vw, 76px) !important;
        }

        .sakura-subtitle {
          font-size: clamp(30px, 10vw, 44px) !important;
          margin-bottom: 22px !important;
        }

        .sakura-search {
          max-width: 100% !important;
        }

        .sakura-featured {
          grid-template-columns: 1fr !important;
          padding-right: 0 !important;
        }

        .sakura-location-card {
          min-height: 230px !important;
        }

        .sakura-dots {
          display: none !important;
        }

        .sakura-recommendations {
          grid-template-columns: 1fr !important;
          margin-top: 16px !important;
        }
      }
    `;
    document.head.appendChild(styleSheet);

    const textToType = "tokyo sakura";
    let typeInterval;
    const startTimeout = setTimeout(() => {
      let currentIdx = 0;
      typeInterval = setInterval(() => {
        if (currentIdx < textToType.length) {
          setSearchText((prev) => prev + textToType[currentIdx]);
          currentIdx += 1;
        } else {
          clearInterval(typeInterval);
          setTimeout(() => {
            setShowRipple(true);
            setTimeout(onSearchComplete, 850);
          }, 650);
        }
      }, 120);
    }, 900);

    const cardTimer = setInterval(() => {
      setActiveCard((prev) => (prev + 1) % cardsData.length);
    }, 2800);

    return () => {
      clearTimeout(startTimeout);
      clearInterval(typeInterval);
      clearInterval(cardTimer);
      document.head.removeChild(fontLink);
      document.head.removeChild(styleSheet);
    };
  }, [onSearchComplete]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.75, staggerChildren: 0.12 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: "spring", stiffness: 110, damping: 18 },
    },
  };

  return (
    <motion.div
      className="sakura-root"
      initial="hidden"
      animate="visible"
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: "blur(14px)",
        transition: { duration: 0.85, ease: [0.43, 0.13, 0.23, 0.96] },
      }}
      variants={containerVariants}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 99999,
        minHeight: "100vh",
        backgroundColor: "#111",
        backgroundImage: `url('${heroImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "28px clamp(28px, 4.6vw, 52px) 24px",
        overflow: "hidden",
        fontFamily: "'Inter', 'Noto Sans JP', sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 0,
          background:
            "linear-gradient(90deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.24) 42%, rgba(0,0,0,0.22) 100%), linear-gradient(180deg, rgba(255,255,255,0.06) 0%, rgba(0,0,0,0.08) 42%, rgba(0,0,0,0.58) 100%)",
          pointerEvents: "none",
        }}
      />

      <button className="sakura-skip" type="button" onClick={onSearchComplete}>
        Skip
      </button>

      <div
        className="sakura-stage"
        style={{
          position: "relative",
          zIndex: 1,
          flex: 1,
          display: "grid",
          gridTemplateColumns: "minmax(330px, 0.92fr) minmax(430px, 1fr)",
          alignItems: "center",
          gap: "clamp(22px, 4vw, 58px)",
          paddingTop: "10px",
        }}
      >
        <div className="sakura-copy" style={{ paddingTop: "30px", minWidth: 0 }}>
          <motion.h1
            className="sakura-title"
            variants={itemVariants}
            style={{
              margin: 0,
              fontSize: "clamp(62px, 6.7vw, 96px)",
              lineHeight: 0.82,
              fontWeight: 900,
              letterSpacing: 0,
              textShadow: "0 18px 46px rgba(0,0,0,0.36)",
            }}
          >
            Geetham
          </motion.h1>

          <motion.div
            className="sakura-subtitle"
            variants={itemVariants}
            style={{
              margin: "10px 0 24px",
              display: "flex",
              alignItems: "center",
              fontFamily: "'Noto Sans JP', 'Inter', sans-serif",
              fontSize: "clamp(34px, 3.7vw, 48px)",
              lineHeight: 1,
              fontWeight: 700,
              letterSpacing: "0.03em",
              textShadow: "0 12px 34px rgba(0,0,0,0.38)",
            }}
          >
            <span>OMR Chennai</span>
            <span
              className="sakura-cursor"
              style={{ display: "inline-block", marginLeft: 10, width: 54, height: 8, background: "white" }}
            />
          </motion.div>

          <motion.div
            className="sakura-search sakura-glass"
            variants={itemVariants}
            style={{
              width: "min(100%, 486px)",
              height: 50,
              borderRadius: 8,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 16px 0 22px",
              overflow: "hidden",
            }}
          >
            <div style={{ minWidth: 0, display: "flex", alignItems: "center" }}>
              <span
                style={{
                  color: searchText ? "white" : "rgba(255,255,255,0.78)",
                  fontSize: 14,
                  fontWeight: searchText ? 600 : 400,
                  whiteSpace: "nowrap",
                }}
              >
                {searchText || "Search..."}
              </span>
              {searchText && !showRipple && (
                <span
                  className="sakura-cursor"
                  style={{ width: 2, height: 18, background: "white", marginLeft: 3 }}
                />
              )}
            </div>

            <div style={{ position: "relative", flexShrink: 0 }}>
              <motion.div
                animate={showRipple ? { scale: [1, 1.32, 1] } : {}}
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: "50%",
                  display: "grid",
                  placeItems: "center",
                  color: "white",
                  background: showRipple ? "rgba(255,255,255,0.28)" : "transparent",
                }}
              >
                <Search size={23} strokeWidth={1.8} />
              </motion.div>

              <AnimatePresence>
                {showRipple && (
                  <motion.span
                    initial={{ scale: 0.7, opacity: 0.75 }}
                    animate={{ scale: 2.4, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: "easeOut" }}
                    style={{
                      position: "absolute",
                      inset: 0,
                      borderRadius: "50%",
                      border: "2px solid white",
                      pointerEvents: "none",
                    }}
                  />
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        <motion.div
          className="sakura-featured"
          variants={itemVariants}
          style={{
            justifySelf: "end",
            width: "min(100%, 540px)",
            display: "grid",
            gridTemplateColumns: "1fr 1.12fr 18px",
            alignItems: "center",
            gap: 22,
            paddingRight: 6,
          }}
        >
          {visibleCards.map((card, index) => (
            <motion.button
              type="button"
              key={card.title}
              className="sakura-location-card"
              onClick={() => setActiveCard(card.index)}
              animate={{
                y: index === 0 ? -8 : 0,
                opacity: index === 0 ? 1 : 0.92,
              }}
              transition={{ type: "spring", stiffness: 130, damping: 18 }}
              style={{
                appearance: "none",
                border: "1px solid rgba(255,255,255,0.28)",
                padding: 0,
                height: index === 0 ? 252 : 336,
                minHeight: index === 0 ? 236 : 292,
                borderRadius: 8,
                overflow: "hidden",
                position: "relative",
                cursor: "pointer",
                color: "white",
                background: "rgba(255,255,255,0.08)",
                boxShadow: "0 26px 62px rgba(0,0,0,0.32)",
                transition: "transform 0.25s ease, border-color 0.25s ease",
              }}
            >
              <img
                src={card.image}
                alt={card.title}
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(180deg, rgba(0,0,0,0.02) 38%, rgba(0,0,0,0.44) 100%)",
                }}
              />
              <div
                className="sakura-card-caption"
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  minHeight: 72,
                  padding: "17px 18px 15px",
                  textAlign: "center",
                }}
              >
                <h2 style={{ margin: 0, fontFamily: "Georgia, serif", fontSize: 16, lineHeight: 1.1 }}>
                  {card.title}
                </h2>
                <p style={{ margin: "6px 0 0", fontSize: 11, fontWeight: 600, opacity: 0.86 }}>
                  {card.subtitle}
                </p>
              </div>
            </motion.button>
          ))}

          <div className="sakura-dots" style={{ display: "flex", flexDirection: "column", gap: 18, alignItems: "center" }}>
            {cardsData.map((card, index) => (
              <button
                key={card.title}
                type="button"
                aria-label={`Show ${card.title}`}
                onClick={() => setActiveCard(index)}
                style={{
                  width: 16,
                  height: 16,
                  borderRadius: "50%",
                  border: "2px solid rgba(255,255,255,0.92)",
                  background: activeCard === index ? "white" : "rgba(255,255,255,0.28)",
                  cursor: "pointer",
                  padding: 0,
                  boxShadow: "0 4px 14px rgba(0,0,0,0.32)",
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div
        className="sakura-recommendations"
        variants={itemVariants}
        style={{
          position: "relative",
          zIndex: 1,
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
          gap: 24,
          marginTop: 16,
        }}
      >
        {recommendations.map((label) => (
          <button
            key={label}
            type="button"
            className="sakura-recommendation sakura-glass"
            style={{
              minHeight: 72,
              borderRadius: 8,
              padding: "13px 18px",
              color: "white",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              textAlign: "left",
              cursor: "pointer",
              transition: "transform 0.25s ease, border-color 0.25s ease",
            }}
          >
            <span style={{ display: "grid", gap: 4 }}>
              <span style={{ fontSize: 13, color: "rgba(255,255,255,0.82)" }}>Find recommendation</span>
              <strong style={{ fontSize: 13, lineHeight: 1.2 }}>{label}</strong>
            </span>
            <ChevronRight size={38} strokeWidth={1.8} style={{ flexShrink: 0 }} />
          </button>
        ))}
      </motion.div>
    </motion.div>
  );
}
