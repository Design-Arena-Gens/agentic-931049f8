"use client";

import { motion, useAnimationFrame } from "framer-motion";
import { useMemo, useRef, useState } from "react";

type Cloud = {
  id: number;
  start: number;
  speed: number;
  scale: number;
  y: number;
};

const randomInRange = (min: number, max: number) =>
  Math.random() * (max - min) + min;

export function WalkingMan() {
  const [time, setTime] = useState(0);
  const clouds = useMemo<Cloud[]>(() => {
    return [...Array(4)].map((_, i) => ({
      id: i,
      start: randomInRange(-50, 50),
      speed: randomInRange(4, 8),
      scale: randomInRange(0.8, 1.4),
      y: randomInRange(-20, 5)
    }));
  }, []);

  const ref = useRef<HTMLDivElement>(null);

  useAnimationFrame((_, delta) => {
    setTime((prev) => (prev + delta / 1000) % 60);
    if (!ref.current) return;
    const offset = (time * 20) % 100;
    ref.current.style.setProperty("--street-shift", `${offset}%`);
  });

  return (
    <div className="scene">
      <div className="sky">
        {clouds.map((cloud) => (
          <motion.div
            key={cloud.id}
            className="cloud"
            style={{ top: `${cloud.y}vh`, scale: cloud.scale }}
            animate={{ x: ["-30vw", "120vw"] }}
            transition={{
              repeat: Infinity,
              duration: 30 / (cloud.speed / 5),
              ease: "linear",
              delay: cloud.start / 10
            }}
          />
        ))}
        <div className="sun" />
      </div>
      <div className="city">
        {[...Array(9)].map((_, index) => (
          <div key={index} className="building" />
        ))}
      </div>
      <div className="street" ref={ref}>
        <div className="street-line" />
        <div className="street-line" />
        <div className="street-line" />
      </div>

      <motion.div
        className="walker"
        animate={{
          x: ["-15vw", "65vw"]
        }}
        transition={{
          repeat: Infinity,
          duration: 12,
          ease: "linear"
        }}
      >
        <div className="man">
          <div className="head" />
          <div className="torso">
            <div className="arm arm-left">
              <motion.div
                animate={{ rotate: [15, -25, 15] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.1,
                  ease: "easeInOut"
                }}
              />
            </div>
            <div className="arm arm-right">
              <motion.div
                animate={{ rotate: [-15, 25, -15] }}
                transition={{
                  repeat: Infinity,
                  duration: 1.1,
                  ease: "easeInOut"
                }}
              />
            </div>
          </div>
          <div className="legs">
            <motion.div
              className="leg leg-left"
              style={{ transformOrigin: "top center" }}
              animate={{ rotate: [-25, 25, -25] }}
              transition={{
                repeat: Infinity,
                duration: 1.1,
                ease: "easeInOut"
              }}
            >
              <div className="calf" />
            </motion.div>
            <motion.div
              className="leg leg-right"
              style={{ transformOrigin: "top center" }}
              animate={{ rotate: [25, -25, 25] }}
              transition={{
                repeat: Infinity,
                duration: 1.1,
                ease: "easeInOut"
              }}
            >
              <div className="calf" />
            </motion.div>
          </div>
        </div>
        <motion.div
          className="shadow"
          animate={{ scaleX: [0.9, 1.05, 0.9] }}
          transition={{ repeat: Infinity, duration: 1.1, ease: "easeInOut" }}
        />
      </motion.div>
    </div>
  );
}
