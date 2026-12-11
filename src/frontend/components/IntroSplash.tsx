import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Logo } from './Logo';

interface IntroSplashProps {
  onEnter: () => void;
}

export function IntroSplash({ onEnter }: IntroSplashProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isEntering, setIsEntering] = useState(false);
  const [progress, setProgress] = useState(0);

  // Auto loading progress sequence
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 2.2;
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  // When progress reaches 100%, trigger automatic curtain slide-up into dashboard
  useEffect(() => {
    if (progress >= 100 && !isEntering) {
      setIsEntering(true);
      const timer = setTimeout(() => {
        onEnter();
      }, 900);
      return () => clearTimeout(timer);
    }
  }, [progress, isEntering, onEnter]);

  // Motion Graphics Background Particle Stream
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Array<{
      x: number;
      y: number;
      vy: number;
      size: number;
      alpha: number;
      color: string;
    }> = [];

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    // Create particles streaming upwards
    const particleCount = 70;
    const colors = ['#3b82f6', '#60a5fa', '#818cf8', '#38bdf8'];
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vy: -(Math.random() * 1.8 + 0.6),
        size: Math.random() * 2.5 + 1,
        alpha: Math.random() * 0.7 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      ctx.strokeStyle = 'rgba(59, 130, 246, 0.04)';
      ctx.lineWidth = 1;
      const stepX = 80;
      for (let x = 0; x < canvas.width; x += stepX) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      particles.forEach((p) => {
        p.y += p.vy;
        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.shadowColor = '#3b82f6';
        ctx.shadowBlur = 10;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.globalAlpha = 1.0;
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <motion.div 
      initial={{ y: 0 }}
      animate={isEntering ? { y: '-100%' } : { y: 0 }}
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.77, 0, 0.175, 1] }}
      className="fixed inset-0 z-[999] overflow-hidden select-none bg-slate-950 font-sans flex items-center justify-center perspective-[1000px]"
    >
      <canvas ref={canvasRef} className="absolute inset-0 block pointer-events-none" />

      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse" />
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[250px] bg-indigo-600/20 rounded-full blur-[100px] pointer-events-none" />

      <motion.div 
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: '600px', opacity: [0, 0.6, 0.3] }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-48 bg-gradient-to-t from-blue-600/30 via-cyan-500/10 to-transparent blur-2xl pointer-events-none"
      />

      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.3)_50%)] bg-[length:100%_4px] opacity-30" />

      <div className="relative z-10 flex flex-col items-center justify-center p-6 text-center max-w-xl w-full">
        
        <div className="relative w-64 h-64 flex items-center justify-center mb-6">
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="absolute inset-0 rounded-full border-2 border-dashed border-blue-500/25"
            style={{ animation: 'spin 20s linear infinite' }}
          />

          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="absolute inset-3 rounded-full border border-cyan-400/30 border-t-transparent border-b-transparent"
            style={{ animation: 'spin 12s linear infinite reverse' }}
          />

          <motion.div
            initial={{ scale: 0.3, opacity: 0 }}
            animate={{ scale: [0.3, 1.3, 1], opacity: [0, 0.8, 0.2] }}
            transition={{ delay: 0.6, duration: 1.2, ease: "easeOut" }}
            className="absolute inset-6 rounded-full bg-blue-500/20 blur-xl pointer-events-none"
          />

          <motion.div
            initial={{ y: 160, opacity: 0, scale: 0.5, rotateX: 35 }}
            animate={{ y: 0, opacity: 1, scale: 1, rotateX: 0 }}
            transition={{ 
              type: "spring", 
              stiffness: 75, 
              damping: 13, 
              delay: 0.15 
            }}
            className="relative z-10 w-40 h-40 bg-white/95 rounded-full p-4.5 shadow-[0_0_60px_rgba(37,99,235,0.5)] border border-blue-400/40 flex items-center justify-center overflow-hidden"
          >
            <motion.div 
              initial={{ x: '-150%' }}
              animate={{ x: '150%' }}
              transition={{ delay: 0.7, duration: 1.1, ease: "easeInOut", repeat: Infinity, repeatDelay: 3 }}
              className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/35 to-transparent -skew-x-12 pointer-events-none"
            />

            <Logo className="w-full h-full select-none" />
          </motion.div>
        </div>

        <div className="space-y-3 mb-8 overflow-hidden">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.45, duration: 0.6, ease: "easeOut" }}
            className="inline-flex items-center gap-2 bg-blue-900/40 border border-blue-500/30 px-4 py-1.5 rounded-full shadow-[0_0_15px_rgba(59,130,246,0.2)]"
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span className="text-[10px] font-mono tracking-[0.25em] text-cyan-300 uppercase font-bold">
              PORTAL EKOSISTEM DIGITAL
            </span>
          </motion.div>

          <div className="overflow-hidden py-1">
            <motion.h1
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.55, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl sm:text-5xl font-extrabold font-mono text-white tracking-[0.18em]"
            >
              UKM<span className="text-blue-500 drop-shadow-[0_0_25px_rgba(59,130,246,0.8)]">LIKM</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 0.85 }}
            transition={{ delay: 0.65, duration: 0.6 }}
            className="text-xs font-mono text-slate-300 max-w-md mx-auto uppercase tracking-widest leading-relaxed"
          >
            Lembaga Inkubasi Kewirausahaan Mahasiswa <br/>
            <span className="text-cyan-400 font-bold">UIN Sunan Gunung Djati Bandung</span>
          </motion.p>
        </div>

        <motion.div
          initial={{ y: 25, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.6 }}
          className="w-full max-w-xs space-y-2.5"
        >
          <div className="h-2.5 w-full bg-slate-900/90 rounded-full overflow-hidden border border-blue-500/30 p-0.5 shadow-[0_0_15px_rgba(30,58,138,0.5)] relative">
            <motion.div 
              className="h-full bg-gradient-to-r from-blue-600 via-cyan-400 to-indigo-500 rounded-full shadow-[0_0_15px_rgba(56,189,248,0.9)] relative"
              style={{ width: `${Math.min(100, Math.floor(progress))}%` }}
              transition={{ ease: "linear" }}
            >
              <div className="absolute right-0 top-0 bottom-0 w-2 bg-white rounded-full blur-[1px] shadow-[0_0_8px_#ffffff]" />
            </motion.div>
          </div>

          <div className="flex items-center justify-between text-[11px] font-mono text-blue-300/90 tracking-wider">
            <span className="flex items-center gap-1.5 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              {progress < 35 ? 'MEMUAT GRAFIK ANIMASI...' : progress < 80 ? 'MEMBUKA PORTAL LIKM...' : 'MENAMPILKAN DASHBOARD...'}
            </span>
            <span className="font-bold text-white">{Math.min(100, Math.floor(progress))}%</span>
          </div>
        </motion.div>

        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          transition={{ delay: 0.95 }}
          className="mt-9 font-mono text-[9px] text-slate-500 tracking-widest uppercase"
        >
          Keluarga Besar Mahasiswa ● EST. 1996 Bandung
        </motion.span>
      </div>
    </motion.div>
  );
}

export default IntroSplash;
