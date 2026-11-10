import React, { useRef, useEffect, useState, useMemo } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles
} from 'lucide-react';

/**
 * PackagingChamberVisualizer
 * Ultra-Clean 3D Isometric Virtual Packaging Simulation Studio
 * Zero clutter, zero overlapping badges:
 * - Clean 3D perspective canvas (drag-to-orbit / auto-spin)
 * - Volumetric 3D particle physics (O2, H2O, CO2) with depth sorting
 * - Clean, non-overlapping docked timeline scrubber
 */
export default function PackagingChamberVisualizer({
  temperatureC = 15,
  thicknessMicrons = 40,
  targetShelfLifeDays = 50,
  simulatedShelfLifeDays = 50,
  materialName = 'LDPE Film',
  structureCode = 'LDPE-AF',
  adjustedOtr = 4200,
  adjustedWvtr = 14.5,
  suitabilityScore = 98,
  commodityName = 'Fresh Produce',
  warnings = [],
  insights = [],
  isFresh = true,
  materialId = 'mat_microperf_ldpe'
}) {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);

  // 3D Camera Orbit State
  const [autoRotate, setAutoRotate] = useState(true);
  const [cameraAngle, setCameraAngle] = useState({ yaw: 0.52, pitch: 0.38 });
  const isDraggingRef = useRef(false);
  const lastMousePosRef = useRef({ x: 0, y: 0 });

  // Interactive Aging Simulation state
  const [isPlaying, setIsPlaying] = useState(false);
  const [simulatedDay, setSimulatedDay] = useState(0);

  // Particles & Sparks
  const particlesRef = useRef([]);
  const sparksRef = useRef([]);
  const animRef = useRef(null);

  // Environmental States
  const isHeatAbuse = temperatureC >= 28;
  const isColdChill = temperatureC <= 6;
  const isBreathable = materialId.includes('microperf') || adjustedOtr > 2500;
  const hasAnaerobicRisk = isFresh && adjustedOtr < 100;

  const maxDays = Math.max(targetShelfLifeDays, simulatedShelfLifeDays, 30);
  const daysRatio = simulatedDay / (simulatedShelfLifeDays || 1);

  // Dynamic Freshness Score
  const currentFreshnessScore = useMemo(() => {
    let base = suitabilityScore;
    if (daysRatio > 1) {
      const overtimeRatio = daysRatio - 1;
      base = Math.max(5, Math.round(base * Math.max(0.1, 1 - overtimeRatio * 2)));
    } else {
      base = Math.max(10, Math.round(base * (1 - daysRatio * 0.35)));
    }
    return base;
  }, [suitabilityScore, daysRatio]);

  // Handle Play/Pause timeline ticker
  useEffect(() => {
    let interval = null;
    if (isPlaying) {
      interval = setInterval(() => {
        setSimulatedDay((prev) => {
          if (prev >= maxDays) {
            setIsPlaying(false);
            return maxDays;
          }
          return prev + 1;
        });
      }, 100);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isPlaying, maxDays]);

  // Initialize 3D Volumetric Particles
  useEffect(() => {
    const count = 75;
    const particles = [];
    for (let i = 0; i < count; i++) {
      const isInternal = Math.random() < 0.38;
      particles.push({
        x: isInternal ? (Math.random() - 0.5) * 130 : (Math.random() - 0.5) * 400,
        y: isInternal ? (Math.random() - 0.5) * 50 + 15 : (Math.random() - 0.5) * 220 - 45,
        z: isInternal ? (Math.random() - 0.5) * 110 : (Math.random() - 0.5) * 260,
        vx: (Math.random() - 0.5) * 0.85,
        vy: isInternal ? -0.45 - Math.random() * 0.5 : (Math.random() - 0.5) * 0.85,
        vz: (Math.random() - 0.5) * 0.85,
        type: isInternal ? 'co2' : Math.random() > 0.4 ? 'o2' : 'h2o',
        radius: Math.random() * 1.5 + 2.2,
        alpha: Math.random() * 0.4 + 0.55
      });
    }
    particlesRef.current = particles;
    sparksRef.current = [];
  }, [materialId]);

  // Mouse Orbit Drag Handlers
  const handleMouseDown = (e) => {
    isDraggingRef.current = true;
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
    setAutoRotate(false);
  };

  const handleMouseMove = (e) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMousePosRef.current.x;
    const dy = e.clientY - lastMousePosRef.current.y;
    setCameraAngle((prev) => ({
      yaw: prev.yaw + dx * 0.007,
      pitch: Math.max(0.12, Math.min(1.15, prev.pitch + dy * 0.007))
    }));
    lastMousePosRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  // 3D Rendering Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let running = true;

    // Retina High-DPI Support
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);

    const width = rect.width;
    const height = rect.height;
    const cx = width / 2;
    const cy = height / 2 + 5;
    const focalLength = 460;

    // 3D Math Helper: Project (x,y,z) with Yaw and Pitch
    const project3D = (x, y, z, yaw, pitch) => {
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      const cosP = Math.cos(pitch);
      const sinP = Math.sin(pitch);
      const y2 = y * cosP - z1 * sinP;
      const z2 = z1 * cosP + y * sinP;

      const scale = focalLength / (z2 + focalLength + 190);
      return {
        x: cx + x1 * scale,
        y: cy + y2 * scale,
        scale,
        depth: z2
      };
    };

    const render = () => {
      if (!running) return;

      let currentYaw = cameraAngle.yaw;
      if (autoRotate && !isDraggingRef.current) {
        currentYaw += 0.0035;
      }
      const currentPitch = cameraAngle.pitch;

      ctx.clearRect(0, 0, width, height);

      // 1. Sleek Studio Background
      const bgGrad = ctx.createRadialGradient(cx, cy - 20, 40, cx, cy, width * 0.75);
      if (isHeatAbuse) {
        bgGrad.addColorStop(0, '#1F1115');
        bgGrad.addColorStop(0.55, '#130B10');
        bgGrad.addColorStop(1, '#090508');
      } else if (isColdChill) {
        bgGrad.addColorStop(0, '#0C1827');
        bgGrad.addColorStop(0.55, '#08111D');
        bgGrad.addColorStop(1, '#040910');
      } else {
        bgGrad.addColorStop(0, '#0E1F1A');
        bgGrad.addColorStop(0.55, '#091512');
        bgGrad.addColorStop(1, '#050C0A');
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // 3D Perspective Floor Grid
      ctx.save();
      ctx.strokeStyle = isHeatAbuse ? 'rgba(239, 68, 68, 0.12)' : 'rgba(16, 185, 129, 0.12)';
      ctx.lineWidth = 1;
      const floorY = 95;
      for (let gx = -260; gx <= 260; gx += 50) {
        const p1 = project3D(gx, floorY, -200, currentYaw, currentPitch);
        const p2 = project3D(gx, floorY, 200, currentYaw, currentPitch);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      for (let gz = -200; gz <= 200; gz += 50) {
        const p1 = project3D(-260, floorY, gz, currentYaw, currentPitch);
        const p2 = project3D(260, floorY, gz, currentYaw, currentPitch);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.stroke();
      }
      ctx.restore();

      // 2. 3D Tray Geometry & Specular Lighting
      const trayWidth = 190;
      const trayDepth = 135;
      const trayHeight = 72;
      const filmGaugeScale = Math.max(3, Math.min(20, Math.round(3 + ((thicknessMicrons - 25) / 95) * 17)));

      const halfW = trayWidth / 2;
      const halfD = trayDepth / 2;
      const topY = -15;
      const botY = topY + trayHeight;
      const botScale = 0.82;

      // Top flange vertices
      const t1 = project3D(-halfW, topY, -halfD, currentYaw, currentPitch);
      const t2 = project3D(halfW, topY, -halfD, currentYaw, currentPitch);
      const t3 = project3D(halfW, topY, halfD, currentYaw, currentPitch);
      const t4 = project3D(-halfW, topY, halfD, currentYaw, currentPitch);

      // Bottom base vertices
      const b1 = project3D(-halfW * botScale, botY, -halfD * botScale, currentYaw, currentPitch);
      const b2 = project3D(halfW * botScale, botY, -halfD * botScale, currentYaw, currentPitch);
      const b3 = project3D(halfW * botScale, botY, halfD * botScale, currentYaw, currentPitch);
      const b4 = project3D(-halfW * botScale, botY, halfD * botScale, currentYaw, currentPitch);

      // Tray Soft Ground Shadow
      ctx.save();
      const shadowGrad = ctx.createRadialGradient(cx, cy + 70, 15, cx, cy + 70, 140);
      shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
      shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(cx, cy + 74, 130, 48, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Tray Walls
      ctx.save();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.beginPath();
      ctx.moveTo(b1.x, b1.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.lineTo(b3.x, b3.y);
      ctx.lineTo(b4.x, b4.y);
      ctx.closePath();
      ctx.fill();

      // Front-Right Wall
      ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(t2.x, t2.y);
      ctx.lineTo(t3.x, t3.y);
      ctx.lineTo(b3.x, b3.y);
      ctx.lineTo(b2.x, b2.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Front-Left Wall
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.beginPath();
      ctx.moveTo(t3.x, t3.y);
      ctx.lineTo(t4.x, t4.y);
      ctx.lineTo(b4.x, b4.y);
      ctx.lineTo(b3.x, b3.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      // 3. 3D Food Commodity
      const foodPos = project3D(0, 24, 0, currentYaw, currentPitch);
      ctx.save();
      // Drop Shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.beginPath();
      ctx.ellipse(foodPos.x, foodPos.y + 18 * foodPos.scale, 42 * foodPos.scale, 18 * foodPos.scale, 0, 0, Math.PI * 2);
      ctx.fill();

      // Vitality Halo
      const auraGrad = ctx.createRadialGradient(foodPos.x, foodPos.y, 8 * foodPos.scale, foodPos.x, foodPos.y, 56 * foodPos.scale);
      if (currentFreshnessScore > 75) {
        auraGrad.addColorStop(0, 'rgba(16, 185, 129, 0.45)');
        auraGrad.addColorStop(1, 'rgba(16, 185, 129, 0)');
      } else if (currentFreshnessScore > 40) {
        auraGrad.addColorStop(0, 'rgba(245, 158, 11, 0.45)');
        auraGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
      } else {
        auraGrad.addColorStop(0, 'rgba(239, 68, 68, 0.45)');
        auraGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
      }
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(foodPos.x, foodPos.y, 56 * foodPos.scale, 0, Math.PI * 2);
      ctx.fill();

      // 3D Shaded Food Geometry
      const foodGrad = ctx.createLinearGradient(
        foodPos.x - 34 * foodPos.scale, foodPos.y - 24 * foodPos.scale,
        foodPos.x + 34 * foodPos.scale, foodPos.y + 24 * foodPos.scale
      );
      if (currentFreshnessScore > 70) {
        foodGrad.addColorStop(0, '#F59E0B');
        foodGrad.addColorStop(0.5, '#D97706');
        foodGrad.addColorStop(1, '#92400E');
      } else if (currentFreshnessScore > 40) {
        foodGrad.addColorStop(0, '#B45309');
        foodGrad.addColorStop(0.7, '#78350F');
        foodGrad.addColorStop(1, '#451A03');
      } else {
        foodGrad.addColorStop(0, '#7F1D1D');
        foodGrad.addColorStop(0.6, '#450A0A');
        foodGrad.addColorStop(1, '#1C0606');
      }

      ctx.fillStyle = foodGrad;
      ctx.beginPath();
      ctx.ellipse(foodPos.x, foodPos.y, 40 * foodPos.scale, 26 * foodPos.scale, -0.15, 0, Math.PI * 2);
      ctx.fill();

      // Specular Sheen
      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.beginPath();
      ctx.ellipse(foodPos.x - 12 * foodPos.scale, foodPos.y - 10 * foodPos.scale, 18 * foodPos.scale, 9 * foodPos.scale, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Commodity Label
      ctx.fillStyle = '#F8FAFC';
      ctx.font = `800 ${Math.max(10, Math.round(12 * foodPos.scale))}px system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.fillText(commodityName.slice(0, 24), foodPos.x, foodPos.y + 40 * foodPos.scale);
      ctx.restore();

      // 4. 3D Volumetric Gas Particles
      const particles = particlesRef.current;
      const tempSpeed = 0.5 + (temperatureC / 40) * 1.8;
      const permeationProb = Math.min(0.48, (adjustedOtr / 8000) * (40 / Math.max(25, thicknessMicrons)));

      particles.forEach((p) => {
        p.x += p.vx * tempSpeed;
        p.y += p.vy * tempSpeed;
        p.z += p.vz * tempSpeed;

        if (p.x < -210) p.x = 210;
        if (p.x > 210) p.x = -210;
        if (p.z < -150) p.z = 150;
        if (p.z > 150) p.z = -150;

        const isOverTray = Math.abs(p.x) < halfW && Math.abs(p.z) < halfD;
        if (isOverTray) {
          if (p.y >= topY - 8 && p.y <= topY + 4 && p.vy > 0) {
            if (Math.random() < permeationProb) {
              p.y = topY + 8;
            } else {
              p.vy = -Math.abs(p.vy);
              p.y = topY - 10;
              if (sparksRef.current.length < 24) {
                const sp = project3D(p.x, topY, p.z, currentYaw, currentPitch);
                sparksRef.current.push({
                  x: sp.x,
                  y: sp.y,
                  vx: (Math.random() - 0.5) * 3,
                  vy: -Math.random() * 2 - 1,
                  life: 1.0,
                  color: p.type === 'o2' ? '#06B6D4' : '#60A5FA'
                });
              }
            }
          }
          if (p.y <= topY + 6 && p.vy < 0) {
            if (isBreathable && Math.random() < 0.35) {
              p.y = topY - 10;
            } else {
              p.vy = Math.abs(p.vy);
              p.y = topY + 8;
            }
          }
        }

        if (p.type === 'co2' && p.y < topY - 24) {
          p.x = (Math.random() - 0.5) * 44;
          p.y = 22;
          p.z = (Math.random() - 0.5) * 44;
          p.vy = -0.45 - Math.random() * 0.45;
        }
      });

      // Project & Sort by Z depth
      const projected = particles.map((p) => {
        const proj = project3D(p.x, p.y, p.z, currentYaw, currentPitch);
        return { ...p, ...proj };
      });
      projected.sort((a, b) => b.depth - a.depth);

      projected.forEach((p) => {
        ctx.save();
        const r = Math.max(1, p.radius * p.scale);
        if (p.type === 'o2') {
          ctx.fillStyle = `rgba(6, 182, 212, ${p.alpha * p.scale})`;
          ctx.shadowColor = '#06B6D4';
          ctx.shadowBlur = 6;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.type === 'h2o') {
          ctx.fillStyle = `rgba(96, 165, 250, ${p.alpha * p.scale})`;
          ctx.shadowColor = '#3B82F6';
          ctx.shadowBlur = 4;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 0.9, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = `rgba(245, 158, 11, ${p.alpha * p.scale})`;
          ctx.shadowColor = '#F59E0B';
          ctx.shadowBlur = 5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // 5. 3D Extruded Top Lid Barrier Film
      ctx.save();
      const filmGrad = ctx.createLinearGradient(t1.x, t1.y, t3.x, t3.y);
      if (structureCode.includes('ALU') || materialId.includes('foil')) {
        filmGrad.addColorStop(0, 'rgba(148, 163, 184, 0.85)');
        filmGrad.addColorStop(0.5, 'rgba(226, 232, 240, 0.95)');
        filmGrad.addColorStop(1, 'rgba(100, 116, 139, 0.85)');
      } else if (structureCode.includes('EVOH') || structureCode.includes('HIGH')) {
        filmGrad.addColorStop(0, 'rgba(13, 148, 136, 0.55)');
        filmGrad.addColorStop(0.5, 'rgba(94, 234, 212, 0.7)');
        filmGrad.addColorStop(1, 'rgba(15, 118, 110, 0.6)');
      } else {
        filmGrad.addColorStop(0, 'rgba(16, 185, 129, 0.35)');
        filmGrad.addColorStop(0.5, 'rgba(52, 211, 153, 0.45)');
        filmGrad.addColorStop(1, 'rgba(5, 150, 105, 0.4)');
      }

      ctx.fillStyle = filmGrad;
      ctx.strokeStyle = '#34D399';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(t1.x, t1.y);
      ctx.lineTo(t2.x, t2.y);
      ctx.lineTo(t3.x, t3.y);
      ctx.lineTo(t4.x, t4.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Gauge Thickness Extrusion
      const t1Ext = project3D(-halfW, topY - filmGaugeScale, -halfD, currentYaw, currentPitch);
      const t2Ext = project3D(halfW, topY - filmGaugeScale, -halfD, currentYaw, currentPitch);
      const t3Ext = project3D(halfW, topY - filmGaugeScale, halfD, currentYaw, currentPitch);
      const t4Ext = project3D(-halfW, topY - filmGaugeScale, halfD, currentYaw, currentPitch);

      ctx.fillStyle = 'rgba(5, 150, 105, 0.5)';
      ctx.beginPath();
      ctx.moveTo(t4.x, t4.y);
      ctx.lineTo(t3.x, t3.y);
      ctx.lineTo(t3Ext.x, t3Ext.y);
      ctx.lineTo(t4Ext.x, t4Ext.y);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Specular Glint
      const glintGrad = ctx.createLinearGradient(t1.x, t1.y, t3.x, t3.y);
      glintGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
      glintGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.25)');
      glintGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.45)');
      glintGrad.addColorStop(0.65, 'rgba(255, 255, 255, 0.05)');
      glintGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = glintGrad;
      ctx.beginPath();
      ctx.moveTo(t1.x, t1.y);
      ctx.lineTo(t2.x, t2.y);
      ctx.lineTo(t3.x, t3.y);
      ctx.lineTo(t4.x, t4.y);
      ctx.closePath();
      ctx.fill();

      // Micro-Perforation Beams
      if (isBreathable) {
        ctx.save();
        const microPoints = [
          { x: -40, z: -30 },
          { x: 30, z: -25 },
          { x: -20, z: 25 },
          { x: 42, z: 30 }
        ];

        microPoints.forEach((pt) => {
          const pBase = project3D(pt.x, topY, pt.z, currentYaw, currentPitch);
          const pTop = project3D(pt.x, topY - 26, pt.z, currentYaw, currentPitch);

          ctx.strokeStyle = 'rgba(52, 211, 153, 0.85)';
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(pBase.x, pBase.y);
          ctx.lineTo(pTop.x, pTop.y);
          ctx.stroke();

          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.arc(pBase.x, pBase.y, 3 * pBase.scale, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = '#10B981';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(pBase.x, pBase.y, 6 * pBase.scale, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.restore();
      }
      ctx.restore();

      // 6. Deflection Sparks
      const sparks = sparksRef.current;
      for (let sIdx = sparks.length - 1; sIdx >= 0; sIdx--) {
        const s = sparks[sIdx];
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.06;

        if (s.life <= 0) {
          sparks.splice(sIdx, 1);
          continue;
        }

        ctx.save();
        ctx.fillStyle = s.color;
        ctx.globalAlpha = s.life;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 6;
        ctx.fillRect(s.x, s.y, 2.5, 2.5);
        ctx.restore();
      }

      // 7. Subtle 3D Orientation Compass
      ctx.save();
      const compX = width - 36;
      const compY = 32;
      const compR = 16;

      ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(compX, compY, compR, 0, Math.PI * 2);
      ctx.stroke();

      const axX = Math.cos(currentYaw) * 12;
      const axZ = Math.sin(currentYaw) * 12;

      ctx.strokeStyle = '#10B981';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(compX, compY);
      ctx.lineTo(compX + axX, compY + axZ * 0.4);
      ctx.stroke();

      ctx.fillStyle = '#94A3B8';
      ctx.font = '700 8px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('3D', compX, compY - compR - 3);
      ctx.restore();

      animRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      running = false;
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [
    temperatureC,
    thicknessMicrons,
    materialId,
    structureCode,
    adjustedOtr,
    adjustedWvtr,
    currentFreshnessScore,
    isHeatAbuse,
    isColdChill,
    isBreathable,
    hasAnaerobicRisk,
    commodityName,
    cameraAngle,
    autoRotate
  ]);

  return (
    <div 
      ref={containerRef}
      style={{ 
        position: 'relative', 
        borderRadius: '16px', 
        overflow: 'hidden', 
        border: '1px solid rgba(255, 255, 255, 0.1)', 
        background: '#090E17',
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.35)',
        userSelect: 'none'
      }}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
    >
      {/* 3D Canvas Viewport */}
      <canvas 
        ref={canvasRef} 
        style={{ width: '100%', height: '280px', display: 'block', cursor: 'grab' }}
      />

      {/* Top Left: Orbit Mode Switch Only */}
      <div 
        style={{
          position: 'absolute',
          top: '12px',
          left: '14px',
          zIndex: 10
        }}
      >
        <button
          type="button"
          onClick={() => setAutoRotate(!autoRotate)}
          style={{
            background: autoRotate ? 'rgba(16, 185, 129, 0.2)' : 'rgba(15, 23, 42, 0.85)',
            backdropFilter: 'blur(10px)',
            border: '1px solid',
            borderColor: autoRotate ? '#10B981' : 'rgba(255, 255, 255, 0.15)',
            borderRadius: '16px',
            padding: '0.25rem 0.65rem',
            color: autoRotate ? '#34D399' : '#94A3B8',
            fontSize: '0.72rem',
            fontWeight: 700,
            cursor: 'pointer',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.35rem'
          }}
        >
          <Sparkles size={11} />
          <span>{autoRotate ? 'Auto-Rotate ON' : 'Drag to Orbit'}</span>
        </button>
      </div>

      {/* Clean, Non-Overlapping Docked Timeline Console */}
      <div 
        style={{ 
          background: 'rgba(11, 19, 32, 0.98)', 
          borderTop: '1px solid rgba(255, 255, 255, 0.1)', 
          padding: '0.75rem 1.15rem',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem'
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <button
              type="button"
              onClick={() => setIsPlaying(!isPlaying)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.35rem',
                padding: '0.38rem 0.85rem',
                background: isPlaying ? '#EF4444' : '#059669',
                color: '#FFFFFF',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 700,
                fontSize: '0.76rem',
                cursor: 'pointer',
                boxShadow: isPlaying ? '0 0 10px rgba(239, 68, 68, 0.4)' : '0 0 10px rgba(16, 185, 129, 0.3)',
                transition: 'all 0.15s ease'
              }}
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
              <span>{isPlaying ? 'Pause' : 'Play Time-Lapse'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setSimulatedDay(0);
              }}
              style={{
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.12)',
                padding: '0.36rem 0.6rem',
                borderRadius: '8px',
                color: '#E2E8F0',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.25rem',
                fontSize: '0.74rem',
                fontWeight: 600
              }}
              title="Reset to Day 0"
            >
              <RotateCcw size={12} />
              <span>Day 0</span>
            </button>
          </div>

          {/* Real-time Day & Freshness HP */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: 800, color: '#F8FAFC' }}>
              Day {simulatedDay} <span style={{ fontSize: '0.72rem', color: '#94A3B8', fontWeight: 500 }}>/ {maxDays}d</span>
            </div>

            <div style={{ 
              fontSize: '0.85rem', 
              fontWeight: 850, 
              color: currentFreshnessScore > 75 ? '#34D399' : currentFreshnessScore > 40 ? '#FBBF24' : '#F87171' 
            }}>
              Freshness: {currentFreshnessScore}%
            </div>
          </div>

        </div>

        {/* Timeline Slider Track */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
          <span style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 600 }}>0d</span>
          <input
            type="range"
            min="0"
            max={maxDays}
            value={simulatedDay}
            onChange={(e) => {
              setIsPlaying(false);
              setSimulatedDay(parseInt(e.target.value, 10));
            }}
            className="range-slider"
            style={{ flex: 1, accentColor: '#10B981' }}
          />
          <span style={{ fontSize: '0.7rem', color: '#94A3B8', fontWeight: 600 }}>{maxDays}d</span>
        </div>

        {/* Freshness Health Glow Bar */}
        <div style={{ width: '100%', height: '4px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '2px', overflow: 'hidden' }}>
          <div 
            style={{ 
              width: `${currentFreshnessScore}%`, 
              height: '100%', 
              background: currentFreshnessScore > 75 ? '#10B981' : currentFreshnessScore > 40 ? '#F59E0B' : '#EF4444',
              boxShadow: currentFreshnessScore > 75 ? '0 0 6px rgba(16, 185, 129, 0.5)' : 'none',
              transition: 'width 0.15s ease, background 0.25s ease'
            }} 
          />
        </div>
      </div>

    </div>
  );
}
