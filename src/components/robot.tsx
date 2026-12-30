"use client";

import { useEffect, useRef, useState } from "react";
import { MOODS, ROBOTS, type Mood, type RobotName } from "@/data/robots";
import { prefersReducedMotion } from "@/lib/motion";
import "@/styles/robot.css";

interface RobotProps {
  who?: RobotName;
  mood?: Mood;
  /** Mood while the pointer is on the robot. */
  over?: Mood;
  bobbing?: boolean;
  /** Offsets the idle animations, so a group does not move in step. */
  delay?: number;
}

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/** A robot in up to three stacked renders (arm, body, head) with live LED eyes that follow the pointer. */
export function Robot({
  who = "PIXI",
  mood = "happy",
  over = "love",
  bobbing = true,
  delay = 0,
}: RobotProps) {
  const root = useRef<HTMLDivElement>(null);
  const head = useRef<HTMLDivElement>(null);
  const eyes = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    let lastMove = 0;
    const look = (x: number, y: number) => {
      if (eyes.current)
        eyes.current.style.transform = `translate(${(x * 15).toFixed(1)}%,${(y * 20).toFixed(1)}%)`;
      if (head.current) {
        head.current.style.transform = `translate(${(x * 1.1).toFixed(2)}%,${(y * 0.7).toFixed(2)}%) rotate(${(x * 4.5).toFixed(2)}deg)`;
      }
    };
    const follow = (event: PointerEvent) => {
      lastMove = Date.now();
      if (!root.current || prefersReducedMotion()) return;
      const box = root.current.getBoundingClientRect();
      const reach = Math.max(260, box.width);
      look(
        clamp((event.clientX - (box.left + box.width / 2)) / reach),
        clamp((event.clientY - (box.top + box.height * 0.48)) / reach),
      );
    };
    // Glance around when nobody has moved the pointer for a while.
    const idle = setInterval(
      () => {
        if (prefersReducedMotion() || Date.now() - lastMove < 4000) return;
        look((Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 0.9);
      },
      2600 + Math.random() * 1800,
    );
    window.addEventListener("pointermove", follow, { passive: true });
    return () => {
      window.removeEventListener("pointermove", follow);
      clearInterval(idle);
    };
  }, []);

  const robot = ROBOTS[who];
  const face = MOODS[hovered ? over : mood];
  const wave = hovered
    ? "pr-wave 1.1s ease-in-out infinite"
    : `pr-wave 5s ease-in-out ${delay * 0.7}s infinite`;

  return (
    <div
      className="rb"
      role="img"
      aria-label={robot.alt}
      ref={root}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          animation: bobbing ? `pr-bob ${4.4 + delay * 0.4}s ease-in-out ${-delay}s infinite` : "none",
        }}
      >
        <div
          style={{ position: "absolute", inset: 0, animation: hovered ? "pr-hop .6s var(--ease) 1" : "none" }}
        >
          {robot.arm && (
            <img alt="" src={robot.arm} style={{ transformOrigin: robot.pivot, animation: wave }} />
          )}
          <img alt="" src={robot.body} />
          <div
            className="hd"
            ref={head}
            style={{ position: "absolute", inset: 0, transformOrigin: "50% 60%" }}
          >
            <img alt="" src={robot.head} />
            <div
              style={{
                position: "absolute",
                left: `${robot.face[0]}%`,
                top: `${robot.face[1]}%`,
                width: `${robot.faceWidth}%`,
                transform: `translate(-50%, -50%) rotate(${robot.tilt})`,
              }}
            >
              <div className="lk" ref={eyes}>
                <svg
                  viewBox="-50 -32 100 64"
                  width="100%"
                  style={{
                    display: "block",
                    overflow: "visible",
                    filter: `drop-shadow(0 0 5px ${robot.accent})`,
                  }}
                  aria-hidden="true"
                >
                  <g className="ey" style={{ animationDelay: `${-delay * 1.3}s` }}>
                    <path d={face.fill} fill={robot.led} />
                    <path
                      d={face.line}
                      fill="none"
                      stroke={robot.led}
                      strokeWidth="8.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </g>
                  <path
                    d={face.mouth}
                    fill="none"
                    stroke={robot.led}
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <path d="M-48 8h5v5h-5zM43 8h5v5h-5z" fill={robot.accent} opacity="0.55" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
