"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

interface Piece {
  src: string;
  className: string;
  rotate?: number;
  delay?: number;
  duration?: number;
  y?: number;
  z?: number;
}

const desktopPieces: Piece[] = [
  {
    src: "/images/float/hero-dominant.svg",
    className: "left-[6%] top-[4%] w-[56%]",
    rotate: -7,
    delay: 0.04,
    duration: 8,
    y: 6,
    z: 2,
  },
  {
    src: "/images/float/hero-king.svg",
    className: "right-[4%] top-[8%] w-[40%]",
    rotate: 6,
    delay: 0.1,
    duration: 7.2,
    y: 8,
    z: 4,
  },
  {
    src: "/images/float/hero-ball.svg",
    className: "right-[0%] top-[44%] w-[36%]",
    rotate: -4,
    delay: 0.14,
    duration: 7.6,
    y: 7,
    z: 3,
  },
  {
    src: "/images/float/hero-dice.svg",
    className: "left-[20%] bottom-[6%] w-[28%]",
    rotate: -10,
    delay: 0.18,
    duration: 6.8,
    y: 7,
    z: 5,
  },
  {
    src: "/images/float/hero-target.svg",
    className: "left-[0%] bottom-[24%] w-[24%]",
    rotate: 8,
    delay: 0.1,
    duration: 8.2,
    y: 5,
    z: 3,
  },
];

const mobilePieces: Piece[] = [
  {
    src: "/images/float/mobile-a.svg",
    className: "left-[8%] top-[6%] w-[54%]",
    rotate: -6,
    delay: 0.04,
    duration: 8,
    y: 4,
    z: 2,
  },
  {
    src: "/images/float/mobile-b.svg",
    className: "right-[4%] top-[10%] w-[42%]",
    rotate: 7,
    delay: 0.1,
    duration: 7.4,
    y: 5,
    z: 3,
  },
  {
    src: "/images/float/mobile-c.svg",
    className: "left-[30%] bottom-[4%] w-[32%]",
    rotate: -5,
    delay: 0.14,
    duration: 7.8,
    y: 4,
    z: 4,
  },
];

function CollageFrame({
  pieces,
  className,
  animateFloat,
}: {
  pieces: Piece[];
  className?: string;
  animateFloat?: boolean;
}) {
  const prefersReducedMotion = useReducedMotion();
  const float = animateFloat && !prefersReducedMotion;

  return (
    <div
      className={`relative mx-auto w-full ${className ?? ""}`}
      aria-hidden="true"
      data-collage="hero"
    >
      {pieces.map((piece) => {
        const inner = (
          <div
            className={`absolute ${piece.className}`}
            style={{
              transform: `rotate(${piece.rotate ?? 0}deg)`,
              zIndex: piece.z ?? 1,
            }}
          >
            <Image
              src={piece.src}
              alt=""
              width={420}
              height={480}
              priority
              className="h-auto w-full select-none"
              draggable={false}
            />
          </div>
        );

        if (!float) {
          return (
            <div key={piece.src} className="absolute inset-0">
              {inner}
            </div>
          );
        }

        return (
          <motion.div
            key={piece.src}
            className="absolute inset-0"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.45,
              delay: piece.delay,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <motion.div
              className="absolute inset-0"
              animate={{ y: [0, -(piece.y ?? 5), 0] }}
              transition={{
                duration: piece.duration ?? 8,
                repeat: Infinity,
                ease: "easeInOut",
                delay: (piece.delay ?? 0) + 0.4,
              }}
            >
              {inner}
            </motion.div>
          </motion.div>
        );
      })}
    </div>
  );
}

export function FloatingCollage() {
  return (
    <>
      <div className="hidden lg:block">
        <CollageFrame
          pieces={desktopPieces}
          className="aspect-[1/0.96] max-w-[620px]"
          animateFloat
        />
      </div>
      <div className="lg:hidden">
        <CollageFrame
          pieces={mobilePieces}
          className="mx-auto h-[min(52vw,340px)] max-h-[360px] w-full max-w-[390px]"
          animateFloat={false}
        />
      </div>
    </>
  );
}
