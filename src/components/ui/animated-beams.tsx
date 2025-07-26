
'use client';

import { cn } from "@/lib/utils";
import React, { useEffect, useRef } from "react";

export const AnimatedBeams = ({
  children,
  className,
  containerClassName,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0;
    const beams: Beam[] = [];
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      w = container.offsetWidth;
      h = container.offsetHeight;
      canvas.width = w;
      canvas.height = h;
    };
    resize();
    window.addEventListener("resize", resize);
    
    container.addEventListener("mousemove", (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    });

    container.addEventListener("mouseleave", () => {
        mouse.x = -9999;
        mouse.y = -9999;
    });


    for (let i = 0; i < 100; i++) {
      beams.push(new Beam(w, h));
    }

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const beam of beams) {
        beam.update(w, h, mouse);
        beam.draw(ctx);
      }
      requestAnimationFrame(loop);
    };
    loop();
    
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <div className={cn("relative h-full w-full", containerClassName)} ref={containerRef}>
      <canvas
        ref={canvasRef}
        className="absolute inset-0 h-full w-full"
      ></canvas>
       <div className={cn("relative z-10", className)}>{children}</div>
    </div>
  );
};

interface MousePosition {
    x: number;
    y: number;
}

class Beam {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  
  constructor(w: number, h: number) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    const angle = Math.random() * 2 * Math.PI;
    const speed = Math.random() * 1.5 + 0.5;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = this.maxLife = Math.random() * 100 + 50;
    
    const primaryHue = 217;
    const accentHue = 158;
    const hue = Math.random() > 0.5 ? primaryHue : accentHue;
    this.color = `hsla(${hue}, 91%, 60%, 0)`;
  }
  
  update(w: number, h: number, mouse: MousePosition) {
    this.x += this.vx;
    this.y += this.vy;
    this.life--;

    const dx = this.x - mouse.x;
    const dy = this.y - mouse.y;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 200) {
        const angle = Math.atan2(dy, dx);
        const force = (200 - dist) / 200;
        this.vx += Math.cos(angle) * force * 2;
        this.vy += Math.sin(angle) * force * 2;
    }

    // Dampen velocity
    this.vx *= 0.98;
    this.vy *= 0.98;


    if (this.x < 0 || this.x > w || this.y < 0 || this.y > h || this.life <= 0) {
      this.reset(w, h);
    }
    
    const opacity = 1 - (this.life / this.maxLife);
    this.color = this.color.replace(/[\d\.]+\)$/, `${opacity * 0.5})`);
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x - this.vx * 20, this.y - this.vy * 20);
    ctx.strokeStyle = this.color;
    ctx.lineWidth = Math.random() * 2 + 0.5;
    ctx.stroke();
  }
  
  reset(w: number, h: number) {
    this.x = Math.random() * w;
    this.y = Math.random() * h;
    const angle = Math.random() * 2 * Math.PI;
    const speed = Math.random() * 1.5 + 0.5;
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.life = this.maxLife = Math.random() * 100 + 50;
  }
}
