// import { FaReact } from "react-icons/fa";
// import { GrNode } from "react-icons/gr";
// import { RiNextjsLine } from "react-icons/ri";
// import { SiExpress } from "react-icons/si";

// import React, { ReactNode, useEffect, useRef } from "react";
// import { createRoot } from "react-dom/client";

// export interface BaseParticle {
//   element: HTMLElement;
//   left: number;
//   size: number;
//   top: number;
// }

// export interface BaseParticleOptions {
//   size?: number;
// }

// export interface CoolParticle extends BaseParticle {
//   direction: number;
//   speedHorz: number;
//   speedUp: number;
//   spinSpeed: number;
//   spinVal: number;
// }

// export interface CoolParticleOptions extends BaseParticleOptions {
//   particleCount?: number;
//   speedHorz?: number;
//   speedUp?: number;
// }

// const getContainer = () => {
//   const id = "_coolMode_effect";
//   const existingContainer = document.getElementById(id);

//   if (existingContainer) {
//     return existingContainer;
//   }

//   const container = document.createElement("div");
//   container.setAttribute("id", id);
//   container.setAttribute(
//     "style",
//     "overflow:hidden; position:fixed; height:100%; top:0; left:0; right:0; bottom:0; pointer-events:none; z-index:2147483647",
//   );

//   document.body.appendChild(container);

//   return container;
// };

// let instanceCounter = 0;

// const applyParticleEffect = (
//   element: HTMLElement,
//   options?: CoolParticleOptions
// ): (() => void) => {
//   instanceCounter++;

//   const icons = [FaReact, GrNode, RiNextjsLine, SiExpress ];
//   const sizes = [15, 20, 25, 35, 45];
//   const limit = 45;

//   let particles: CoolParticle[] = [];
//   let autoAddParticle = false;
//   let mouseX = 0;
//   let mouseY = 0;

//   const container = getContainer();

//   function generateParticle() {
//     const size =
//       options?.size || sizes[Math.floor(Math.random() * sizes.length)];
//     const speedHorz = options?.speedHorz || Math.random() * 10;
//     const speedUp = options?.speedUp || Math.random() * 25;
//     const spinVal = Math.random() * 360;
//     const spinSpeed = Math.random() * 35 * (Math.random() <= 0.5 ? -1 : 1);
//     const top = mouseY - size / 2;
//     const left = mouseX - size / 2;
//     const direction = Math.random() <= 0.5 ? -1 : 1;

//     const particle = document.createElement("div");

//     const Icon = icons[Math.floor(Math.random() * icons.length)];
//     const root = createRoot(particle);
//     root.render(<Icon style={{ fontSize: size, color: `hsl(${Math.random() * 360}, 70%, 50%)` }} />);

//     particle.style.position = "absolute";
//     particle.style.transform = `translate3d(${left}px, ${top}px, 0px) rotate(${spinVal}deg)`;

//     container.appendChild(particle);

//     particles.push({
//       direction,
//       element: particle,
//       left,
//       size,
//       speedHorz,
//       speedUp,
//       spinSpeed,
//       spinVal,
//       top,
//     });
//   }

//   function refreshParticles() {
//     particles.forEach((p) => {
//       p.left = p.left - p.speedHorz * p.direction;
//       p.top = p.top - p.speedUp;
//       p.speedUp = Math.min(p.size, p.speedUp - 1);
//       p.spinVal = p.spinVal + p.spinSpeed;

//       if (
//         p.top >=
//         Math.max(window.innerHeight, document.body.clientHeight) + p.size
//       ) {
//         particles = particles.filter((o) => o !== p);
//         p.element.remove();
//       }

//       p.element.style.transform = `translate3d(${p.left}px, ${p.top}px, 0px) rotate(${p.spinVal}deg)`;
//     });
//   }

//   let animationFrame: number | undefined;

//   let lastParticleTimestamp = 0;
//   const particleGenerationDelay = 30;

//   function loop() {
//     const currentTime = performance.now();
//     if (
//       autoAddParticle &&
//       particles.length < limit &&
//       currentTime - lastParticleTimestamp > particleGenerationDelay
//     ) {
//       generateParticle();
//       lastParticleTimestamp = currentTime;
//     }

//     refreshParticles();
//     animationFrame = requestAnimationFrame(loop);
//   }

//   loop();

//   const isTouchInteraction = "ontouchstart" in window;

//   const tap = isTouchInteraction ? "touchstart" : "mousedown";
//   const tapEnd = isTouchInteraction ? "touchend" : "mouseup";
//   const move = isTouchInteraction ? "touchmove" : "mousemove";

//   const updateMousePosition = (e: MouseEvent | TouchEvent) => {
//     if ("touches" in e) {
//       mouseX = e.touches?.[0].clientX;
//       mouseY = e.touches?.[0].clientY;
//     } else {
//       mouseX = e.clientX;
//       mouseY = e.clientY;
//     }
//   };

//   const tapHandler = (e: MouseEvent | TouchEvent) => {
//     updateMousePosition(e);
//     autoAddParticle = true;
//   };

//   const disableAutoAddParticle = () => {
//     autoAddParticle = false;
//   };

//   element.addEventListener(move, updateMousePosition, { passive: true });
//   element.addEventListener(tap, tapHandler, { passive: true });
//   element.addEventListener(tapEnd, disableAutoAddParticle, { passive: true });
//   element.addEventListener("mouseleave", disableAutoAddParticle, {
//     passive: true,
//   });

//   return () => {
//     element.removeEventListener(move, updateMousePosition);
//     element.removeEventListener(tap, tapHandler);
//     element.removeEventListener(tapEnd, disableAutoAddParticle);
//     element.removeEventListener("mouseleave", disableAutoAddParticle);

//     const interval = setInterval(() => {
//       if (animationFrame && particles.length === 0) {
//         cancelAnimationFrame(animationFrame);
//         clearInterval(interval);

//         if (--instanceCounter === 0) {
//           container.remove();
//         }
//       }
//     }, 500);
//   };
// };

// interface CoolModeProps {
//   children: ReactNode;
//   options?: CoolParticleOptions;
// }

// export const CoolMode: React.FC<CoolModeProps> = ({ children, options }) => {
//   const ref = useRef<HTMLElement>(null);

//   useEffect(() => {
//     if (ref.current) {
//       return applyParticleEffect(ref.current, options);
//     }
//   }, [options]);

//   return React.cloneElement(children as React.ReactElement, { ref });
// };



import { FaReact } from "react-icons/fa";
import { GrNode } from "react-icons/gr";
import { RiNextjsLine } from "react-icons/ri";
import { SiExpress } from "react-icons/si";

import React, { ReactNode, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { IoCodeSlashSharp } from "react-icons/io5";

export interface BaseParticle {
  element: HTMLElement;
  left: number;
  size: number;
  top: number;
}

export interface BaseParticleOptions {
  size?: number;
}

export interface CoolParticle extends BaseParticle {
  direction: number;
  speedHorz: number;
  speedUp: number;
  spinSpeed: number;
  spinVal: number;
}

export interface CoolParticleOptions extends BaseParticleOptions {
  particleCount?: number;
  speedHorz?: number;
  speedUp?: number;
}

const getContainer = () => {
  const id = "_coolMode_effect";
  const existingContainer = document.getElementById(id);

  if (existingContainer) {
    return existingContainer;
  }

  const container = document.createElement("div");
  container.setAttribute("id", id);
  container.setAttribute(
    "style",
    "overflow:hidden; position:fixed; height:100%; top:0; left:0; right:0; bottom:0; pointer-events:none; z-index:2147483647",
  );

  document.body.appendChild(container);

  return container;
};

let instanceCounter = 0;

const applyParticleEffect = (
  element: HTMLElement,
  options?: CoolParticleOptions
): (() => void) => {
  instanceCounter++;

  const icons = [FaReact, GrNode, RiNextjsLine, SiExpress, IoCodeSlashSharp ];
  const sizes = [15, 20, 25, 35, 45];
  const limit = 45;

  let particles: CoolParticle[] = [];
  let autoAddParticle = false;
  let mouseX = 0;
  let mouseY = 0;

  const container = getContainer();

  function generateParticle() {
    const size =
      options?.size || sizes[Math.floor(Math.random() * sizes.length)];
    const speedHorz = options?.speedHorz || Math.random() * 10;
    const speedUp = options?.speedUp || Math.random() * 25;
    const spinVal = Math.random() * 360;
    const spinSpeed = Math.random() * 35 * (Math.random() <= 0.5 ? -1 : 1);
    const top = mouseY - size / 2;
    const left = mouseX - size / 2;
    const direction = Math.random() <= 0.5 ? -1 : 1;

    const particle = document.createElement("div");

    const Icon = icons[Math.floor(Math.random() * icons.length)];
    const root = createRoot(particle);
    root.render(<Icon style={{ fontSize: size, color: `hsl(${Math.random() * 360}, 70%, 50%)` }} />);

    particle.style.position = "absolute";
    particle.style.transform = `translate3d(${left}px, ${top}px, 0px) rotate(${spinVal}deg)`;

    container.appendChild(particle);

    particles.push({
      direction,
      element: particle,
      left,
      size,
      speedHorz,
      speedUp,
      spinSpeed,
      spinVal,
      top,
    });
  }

  function refreshParticles() {
    particles.forEach((p) => {
      p.left = p.left - p.speedHorz * p.direction;
      p.top = p.top - p.speedUp;
      p.speedUp = Math.min(p.size, p.speedUp - 1);
      p.spinVal = p.spinVal + p.spinSpeed;

      if (
        p.top >=
        Math.max(window.innerHeight, document.body.clientHeight) + p.size
      ) {
        particles = particles.filter((o) => o !== p);
        p.element.remove();
      }

      p.element.style.transform = `translate3d(${p.left}px, ${p.top}px, 0px) rotate(${p.spinVal}deg)`;
    });
  }

  let animationFrame: number | undefined;

  let lastParticleTimestamp = 0;
  const particleGenerationDelay = 300;

  function loop() {
    const currentTime = performance.now();
    if (
      autoAddParticle &&
      particles.length < limit &&
      currentTime - lastParticleTimestamp > particleGenerationDelay
    ) {
      generateParticle();
      lastParticleTimestamp = currentTime;
    }

    refreshParticles();
    animationFrame = requestAnimationFrame(loop);
  }

  loop();

  const isTouchInteraction = "ontouchstart" in window;

  const move = isTouchInteraction ? "touchmove" : "mousemove";
  const hoverStart = isTouchInteraction ? "touchstart" : "mouseenter";
  const hoverEnd = isTouchInteraction ? "touchend" : "mouseleave";

  const updateMousePosition = (e: MouseEvent | TouchEvent) => {
    if ("touches" in e) {
      mouseX = e.touches?.[0].clientX;
      mouseY = e.touches?.[0].clientY;
    } else {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }
  };

  const startParticles = (e: MouseEvent | TouchEvent) => {
    updateMousePosition(e);
    autoAddParticle = true;
  };

  const stopParticles = () => {
    autoAddParticle = false;
  };

  element.addEventListener(move, updateMousePosition, { passive: true });
  element.addEventListener(hoverStart, startParticles, { passive: true });
  element.addEventListener(hoverEnd, stopParticles, { passive: true });

  return () => {
    element.removeEventListener(move, updateMousePosition);
    element.removeEventListener(hoverStart, startParticles);
    element.removeEventListener(hoverEnd, stopParticles);

    const interval = setInterval(() => {
      if (animationFrame && particles.length === 0) {
        cancelAnimationFrame(animationFrame);
        clearInterval(interval);

        if (--instanceCounter === 0) {
          container.remove();
        }
      }
    }, 500);
  };
};

interface CoolModeProps {
  children: ReactNode;
  options?: CoolParticleOptions;
}

export const CoolMode: React.FC<CoolModeProps> = ({ children, options }) => {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    if (ref.current) {
      return applyParticleEffect(ref.current, options);
    }
  }, [options]);

  return React.cloneElement(children as React.ReactElement, { ref });
};
