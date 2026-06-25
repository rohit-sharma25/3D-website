import { useEffect, useMemo, useState } from "react";
import Particles from "@tsparticles/react";

import { loadSlim } from "@tsparticles/slim";
import { CanvasScrubber } from "../components/CanvasScrubber";
import { motion } from "framer-motion";

export const HeroScene = () => {
  const [init, setInit] = useState(false);

  // Initialize tsparticles
  useEffect(() => {
    import("@tsparticles/engine").then(({ tsParticles }) => {
      loadSlim(tsParticles).then(() => setInit(true));
    });
  }, []);

  const particlesOptions = useMemo(() => ({
    background: {
      color: {
        value: "transparent",
      },
    },
    fpsLimit: 120,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "repulse",
        },
      },
      modes: {
        repulse: {
          distance: 100,
          duration: 0.4,
        },
      },
    },
    particles: {
      color: {
        value: "#ffffff",
      },
      links: {
        color: "#ffffff",
        distance: 150,
        enable: true,
        opacity: 0.1,
        width: 1,
      },
      move: {
        direction: "none" as const,
        enable: true,
        outModes: {
          default: "bounce" as const,
        },
        random: false,
        speed: 0.5,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 80,
      },
      opacity: {
        value: 0.3,
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 2 },
      },
    },
    detectRetina: true,
  }), []);

  const headlineText = "Discover the Universe".split(" ");

  return (
    <div className="relative w-full bg-background min-h-screen">
      {/* Background Particles layer */}
      {init && (
        <div className="absolute inset-0 z-0 pointer-events-none opacity-50">
          <Particles
            id="tsparticles"
            options={particlesOptions}
            className="w-full h-full"
          />
        </div>
      )}

      {/* The cinematic scrub sequence */}
      <div className="relative z-10">
        <CanvasScrubber />
      </div>

      {/* Overlay UI elements */}
      <div className="fixed inset-0 z-20 pointer-events-none flex flex-col justify-center items-center text-center p-6">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.15,
                delayChildren: 0.5,
              },
            },
          }}
          className="flex flex-wrap justify-center gap-4 text-5xl md:text-8xl font-black tracking-tighter"
        >
          {headlineText.map((word, index) => (
            <motion.span
              key={index}
              variants={{
                hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
                visible: { opacity: 1, y: 0, filter: "blur(0px)" },
              }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-foreground"
            >
              {word === "Universe" ? (
                <span className="text-gradient drop-shadow-[0_0_15px_rgba(123,97,255,0.5)]">
                  {word}
                </span>
              ) : (
                word
              )}
            </motion.span>
          ))}
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          className="mt-6 text-lg md:text-xl text-foreground/70 max-w-2xl"
        >
          Scroll to explore the next generation of 3D cinematic web experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 pointer-events-auto"
        >
          <button className="relative px-8 py-4 rounded-full bg-primary/20 border border-primary/50 text-foreground font-semibold overflow-hidden group transition-all hover:bg-primary/40 hover:scale-105">
            <span className="relative z-10">Get Started</span>
            <div className="absolute inset-0 bg-glow-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
          </button>
        </motion.div>
      </div>

      {/* Extra scrolling space to let ScrollTrigger work smoothly */}
      <div className="h-[200vh] w-full bg-background relative z-30 flex items-center justify-center">
        <h2 className="text-4xl text-white opacity-20">End of sequence</h2>
      </div>
    </div>
  );
};
