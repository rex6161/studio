
'use client';

import { cn } from "@/lib/utils";
import React, { useEffect, useRef } from "react";

export const VortexBackground = ({
  children,
  className,
  containerClassName,
  particleCount = 700,
  rangeY = 100,
  baseHue = 240,
}: {
  children?: React.ReactNode;
  className?: string;
  containerClassName?: string;
  particleCount?: number;
  rangeY?: number;
  baseHue?: number;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlePoolRef = useRef<Particle[]>([]);
  const particleCountRef = useRef<number>(particleCount);
  const rangeYRef = useRef<number>(rangeY);
  const baseHueRef = useRef<number>(baseHue);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0, h = 0, center: [number, number] = [0, 0];
    const particlePool = particlePoolRef.current;
    
    const resize = () => {
      w = container.offsetWidth;
      h = container.offsetHeight;
      canvas.width = w;
      canvas.height = h;
      center = [w / 2, h / 2];
    };
    resize();
    window.addEventListener("resize", resize);

    while (particlePool.length < particleCountRef.current) {
      particlePool.push(new Particle(center));
    }

    const loop = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      for (const p of particlePool) {
        p.update(center, baseHueRef.current, rangeYRef.current);
        p.draw(ctx);
      }
      requestAnimationFrame(loop);
    };
    loop();
    
    return () => window.removeEventListener("resize", resize);
  }, [baseHue, particleCount, rangeY]);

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

class Particle {
  x: number;
  y: number;
  angle: number;
  speed: number;
  radius: number;
  color: string;

  constructor(center: [number, number]) {
    this.x = center[0];
    this.y = center[1];
    this.angle = Math.random() * 360;
    this.speed = (Math.random() * 1.8 - 0.9) * 0.5;
    this.radius = Math.random() + 0.5;
    this.color = `hsla(0, 0%, 0%, 0)`;
  }
  
  update(center: [number, number], baseHue: number, rangeY: number) {
    this.x = center[0] + Math.cos(this.angle * (Math.PI / 180)) * this.radius * (center[0] * 0.7);
    this.y = center[1] + Math.sin(this.angle * (Math.PI / 180)) * this.radius * (center[1] * 0.7);
    this.angle += this.speed;

    const hue = baseHue + (this.y / rangeY) * 60;
    this.color = `hsla(${hue}, 75%, 58%, ${
      this.radius / 1.5
    })`;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}
