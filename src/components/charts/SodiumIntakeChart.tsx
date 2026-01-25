import React, { useEffect, useRef } from 'react';

interface GaugeProps {
  value: number;
  max: number;
  label: string;
  children: React.ReactNode;
}

const SodiumIntakeChart: React.FC<GaugeProps> = ({ value, max, label, children }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  // 半圆参数
  const START = Math.PI;      // 左端
  const TOTAL = Math.PI;      // 180°

  // 圆弧配置
  const GAP = 0.2;           // 每段真实间隔角度
  const sections = [
    { rate: 0.25, color: '#9ecbff' },
    { rate: 0.25, color: '#9fe6a0' },
    { rate: 0.5, color: '#fa5a65' },
  ];

  const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

  const drawArcs = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number
  ) => {
    let cursor = START;

    sections.forEach(({ rate, color }) => {
      const full = rate * TOTAL;
      const start = cursor + GAP / 2;
      const end = start + full - GAP;

      ctx.beginPath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.arc(cx, cy, r, start, end);
      ctx.stroke();

      cursor += full;
    });
  };

  const drawPointer = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    r: number,
    angle: number
  ) => {
    ctx.beginPath();
    ctx.strokeStyle = '#fa5a65';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.moveTo(cx, cy);
    ctx.lineTo(
      cx + Math.cos(angle) * (r - 30),
      cy + Math.sin(angle) * (r - 30)
    );
    ctx.stroke();

    ctx.beginPath();
    ctx.fillStyle = '#fa5a65';
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawText = (
    ctx: CanvasRenderingContext2D,
    cx: number,
    cy: number,
    progress: number
  ) => {
    const currentValue = Math.round(value * progress);

    ctx.textAlign = 'center';

    // 数字
    ctx.fillStyle = '#fa5a65';
    ctx.font = 'bold 36px Arial';
    const valueWidth = ctx.measureText(currentValue.toString()).width;
    ctx.fillText(currentValue.toString(), cx, cy + 50);

    // mg（防覆盖）
    ctx.fillStyle = '#999';
    ctx.font = '24px Arial';
    ctx.fillText('mg', cx + valueWidth / 2 + 18, cy + 50);

    // 描述文字
    ctx.fillStyle = '#aaa';
    ctx.font = '24px Arial';
    ctx.fillText(label, cx, cy + 90);
  };

  const animate = (
    ctx: CanvasRenderingContext2D,
    startTime: number,
    duration: number,
    ts: number
  ) => {
    const progress = Math.min((ts - startTime) / duration, 1);
    const eased = easeOutCubic(progress);

    const canvas = ctx.canvas;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // ===== 核心居中布局 =====
    const cx = canvas.width / 2;
    const cy = canvas.height / 2 + 20;
    const r = Math.min(canvas.width, canvas.height) / 2 - 50;

    drawArcs(ctx, cx, cy, r);

    const percent = Math.min(value / max, 1);
    const angle = START + eased * percent * TOTAL;
    drawPointer(ctx, cx, cy, r, angle);

    drawText(ctx, cx, cy, progress);

    if (progress < 1) {
      requestAnimationFrame((t) =>
        animate(ctx, startTime, duration, t)
      );
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = container.clientWidth / 2;
      canvas.height = container.clientHeight;
      if (canvas.nextElementSibling) {
        (canvas.nextElementSibling as HTMLDivElement).style.width = `${container.clientWidth / 2}px`;
      }
    };

    resize();
    window.addEventListener('resize', resize);

    let start: number | null = null;
    const duration = 1000;

    const loop = (ts: number) => {
      if (!start) start = ts;
      animate(ctx, start, duration, ts);
    };

    requestAnimationFrame(loop);

    return () => window.removeEventListener('resize', resize);
  }, [value, max, label]);

  return (
    <div
      ref={containerRef}
      className="w-full p-4"
    >
      <div className="w-full flex justify-center items-center relative">
        <canvas ref={canvasRef} width={360} height={360} />
        {children}
      </div>
    </div>
  );
};

export default SodiumIntakeChart;
