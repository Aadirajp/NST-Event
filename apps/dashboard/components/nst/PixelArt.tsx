'use client';

import React from 'react';

export function NstPixelLogo({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="0" y="0" width="16" height="16" fill="#061431" />
      <rect x="1" y="1" width="14" height="14" fill="#112a60" />
      <rect x="1" y="1" width="14" height="1" fill="#6ad5e7" />
      {/* Pixel N */}
      <rect x="3" y="3" width="2" height="10" fill="#a8e27c" />
      <rect x="11" y="3" width="2" height="10" fill="#a8e27c" />
      <rect x="5" y="5" width="2" height="2" fill="#a8e27c" />
      <rect x="7" y="7" width="2" height="2" fill="#f4f6d2" />
      <rect x="9" y="9" width="2" height="2" fill="#a8e27c" />
      {/* Spark corner */}
      <rect x="12" y="2" width="2" height="2" fill="#d9a520" />
    </svg>
  );
}

export function PixelCloud({
  className = '',
  fill = '#f4f0e1',
  shade = '#c9dbe3',
}: {
  className?: string;
  fill?: string;
  shade?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 16"
      className={className}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <rect x="10" y="2" width="10" height="4" fill={fill} />
      <rect x="20" y="4" width="8" height="4" fill={fill} />
      <rect x="6" y="6" width="26" height="6" fill={fill} />
      <rect x="2" y="10" width="36" height="4" fill={fill} />
      <rect x="2" y="12" width="36" height="2" fill={shade} />
      <rect x="6" y="10" width="4" height="2" fill={shade} />
      <rect x="26" y="10" width="8" height="2" fill={shade} />
    </svg>
  );
}

export function PixelStepDivider({
  from = '#0b1f4b',
  to = '#f4f0e1',
  flip = false,
}: {
  from?: string;
  to?: string;
  flip?: boolean;
}) {
  return (
    <div
      className="w-full overflow-hidden leading-none select-none pointer-events-none"
      style={{ backgroundColor: from, transform: flip ? 'scaleX(-1)' : undefined }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1200 40"
        preserveAspectRatio="none"
        className="w-full h-7 sm:h-9 md:h-10 block"
        shapeRendering="crispEdges"
      >
        {/* Stepped pixel blocks */}
        <path
          fill={to}
          d="M0,40 L0,24 L60,24 L60,16 L120,16 L120,24 L180,24 L180,8 L240,8 L240,16 L300,16 L300,24 L380,24 L380,16 L440,16 L440,24 L500,24 L500,12 L560,12 L560,20 L620,20 L620,24 L700,24 L700,10 L760,10 L760,18 L820,18 L820,24 L880,24 L880,16 L940,16 L940,8 L1000,8 L1000,20 L1060,20 L1060,24 L1120,24 L1120,14 L1200,14 L1200,40 Z"
        />
      </svg>
    </div>
  );
}

export function CampusSkylineSilhouette() {
  return (
    <svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="xMidYMax slice"
      className="w-full h-full block"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Distant hills layer */}
      <path
        fill="#16427a"
        d="M0,220 L0,130 L80,130 L80,115 L180,115 L180,100 L280,100 L280,120 L400,120 L400,108 L520,108 L520,128 L660,128 L660,96 L780,96 L780,118 L920,118 L920,102 L1060,102 L1060,124 L1200,124 L1200,108 L1340,108 L1340,132 L1440,132 L1440,220 Z"
      />
      {/* Midground NST Campus Buildings */}
      <path
        fill="#0d2659"
        d="M0,220 L0,156 L50,156 L50,140 L110,140 L110,156 L170,156 L170,112 L250,112 L250,96 L270,96 L270,84 L290,84 L290,96 L310,96 L310,112 L340,112 L340,152 L420,152 L420,126 L510,126 L510,148 L610,148 L610,118 L660,118 L660,92 L720,76 L780,92 L780,118 L830,118 L830,148 L930,148 L930,120 L1020,120 L1020,146 L1100,146 L1100,108 L1190,108 L1190,134 L1260,134 L1260,152 L1340,152 L1340,128 L1400,128 L1400,156 L1440,156 L1440,220 Z"
      />
      {/* Lit campus windows (warm gold & ice cyan) */}
      <g>
        <rect x="190" y="124" width="8" height="8" fill="#f4f6d2" opacity="0.85" />
        <rect x="210" y="124" width="8" height="8" fill="#6ad5e7" opacity="0.8" />
        <rect x="230" y="124" width="8" height="8" fill="#f4f6d2" opacity="0.65" />
        <rect x="190" y="140" width="8" height="8" fill="#6ad5e7" opacity="0.7" />
        <rect x="230" y="140" width="8" height="8" fill="#f4f6d2" opacity="0.9" />
        <rect x="276" y="96" width="8" height="8" fill="#d9a520" opacity="0.95" />
        <rect x="440" y="138" width="8" height="8" fill="#f4f6d2" opacity="0.75" />
        <rect x="462" y="138" width="8" height="8" fill="#a8e27c" opacity="0.85" />
        <rect x="484" y="138" width="8" height="8" fill="#6ad5e7" opacity="0.65" />
        {/* Main auditorium spire lights */}
        <rect x="692" y="102" width="10" height="10" fill="#f4f6d2" opacity="0.95" />
        <rect x="714" y="102" width="12" height="10" fill="#a8e27c" opacity="0.95" />
        <rect x="738" y="102" width="10" height="10" fill="#f4f6d2" opacity="0.95" />
        <rect x="676" y="128" width="10" height="10" fill="#6ad5e7" opacity="0.8" />
        <rect x="700" y="128" width="10" height="10" fill="#f4f6d2" opacity="0.85" />
        <rect x="728" y="128" width="10" height="10" fill="#6ad5e7" opacity="0.85" />
        <rect x="754" y="128" width="10" height="10" fill="#d9a520" opacity="0.8" />
        <rect x="950" y="132" width="8" height="8" fill="#f4f6d2" opacity="0.8" />
        <rect x="974" y="132" width="8" height="8" fill="#6ad5e7" opacity="0.8" />
        <rect x="996" y="132" width="8" height="8" fill="#a8e27c" opacity="0.7" />
        <rect x="1120" y="122" width="8" height="8" fill="#f4f6d2" opacity="0.9" />
        <rect x="1142" y="122" width="8" height="8" fill="#6ad5e7" opacity="0.75" />
        <rect x="1164" y="122" width="8" height="8" fill="#f4f6d2" opacity="0.7" />
        <rect x="1120" y="140" width="8" height="8" fill="#d9a520" opacity="0.85" />
        <rect x="1164" y="140" width="8" height="8" fill="#6ad5e7" opacity="0.85" />
      </g>
      {/* Foreground stepped base */}
      <path
        fill="#0b1f4b"
        d="M0,220 L0,180 L120,180 L120,172 L240,172 L240,184 L380,184 L380,168 L520,168 L520,180 L650,180 L650,164 L790,164 L790,180 L940,180 L940,170 L1080,170 L1080,184 L1240,184 L1240,172 L1380,172 L1380,182 L1440,182 L1440,220 Z"
      />
    </svg>
  );
}

export function CampusVoxelScene() {
  return (
    <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] bg-[#133d7e] overflow-hidden">
      <svg
        viewBox="0 0 320 200"
        className="w-full h-full block"
        shapeRendering="crispEdges"
        role="img"
        aria-label="Pixel art dusk illustration of Newton School of Technology campus courtyard with illuminated labs, auditorium spire, and amphitheatre"
      >
        {/* Dusk sky bands */}
        <rect x="0" y="0" width="320" height="40" fill="#123b7c" />
        <rect x="0" y="40" width="320" height="35" fill="#1a579b" />
        <rect x="0" y="75" width="320" height="28" fill="#2b7cb0" />
        <rect x="0" y="103" width="320" height="22" fill="#5da2bd" />
        <rect x="0" y="125" width="320" height="12" fill="#d9a520" opacity="0.28" />

        {/* Stars */}
        <rect x="28" y="18" width="2" height="2" fill="#f4f6d2" />
        <rect x="74" y="30" width="2" height="2" fill="#f4f6d2" opacity="0.7" />
        <rect x="130" y="14" width="2" height="2" fill="#6ad5e7" />
        <rect x="210" y="22" width="2" height="2" fill="#f4f6d2" />
        <rect x="268" y="16" width="2" height="2" fill="#f4f6d2" opacity="0.8" />
        <rect x="292" y="38" width="2" height="2" fill="#6ad5e7" opacity="0.8" />

        {/* Moon */}
        <rect x="236" y="30" width="20" height="20" fill="#f4f6d2" />
        <rect x="232" y="34" width="28" height="12" fill="#f4f6d2" />
        <rect x="240" y="26" width="12" height="28" fill="#f4f6d2" />
        <rect x="242" y="36" width="4" height="4" fill="#d8dfb2" />

        {/* Clouds */}
        <rect x="34" y="46" width="46" height="6" fill="#ebe5d0" opacity="0.85" />
        <rect x="44" y="40" width="26" height="6" fill="#ebe5d0" opacity="0.85" />
        <rect x="148" y="54" width="52" height="6" fill="#ebe5d0" opacity="0.7" />
        <rect x="160" y="48" width="24" height="6" fill="#ebe5d0" opacity="0.7" />

        {/* Distant campus hill */}
        <rect x="0" y="122" width="320" height="20" fill="#0e2c61" />
        <rect x="0" y="132" width="320" height="68" fill="#0b1f4b" />

        {/* Left Lab Block */}
        <rect x="26" y="96" width="68" height="52" fill="#112a60" />
        <rect x="26" y="92" width="68" height="4" fill="#6ad5e7" />
        <rect x="34" y="106" width="10" height="8" fill="#f4f6d2" />
        <rect x="50" y="106" width="10" height="8" fill="#6ad5e7" />
        <rect x="66" y="106" width="10" height="8" fill="#f4f6d2" />
        <rect x="34" y="122" width="10" height="8" fill="#a8e27c" />
        <rect x="50" y="122" width="10" height="8" fill="#f4f6d2" />
        <rect x="66" y="122" width="10" height="8" fill="#6ad5e7" />

        {/* Center Main Auditorium / Dome */}
        <rect x="114" y="76" width="92" height="72" fill="#163675" />
        <rect x="128" y="64" width="64" height="12" fill="#1a478e" />
        <rect x="148" y="50" width="24" height="14" fill="#2b5ba3" />
        <rect x="158" y="34" width="4" height="16" fill="#d9a520" />
        <rect x="156" y="30" width="8" height="4" fill="#a8e27c" />
        {/* Illuminated facade sign */}
        <rect x="134" y="84" width="52" height="12" fill="#061431" />
        <rect x="140" y="88" width="8" height="4" fill="#a8e27c" />
        <rect x="152" y="88" width="8" height="4" fill="#f4f6d2" />
        <rect x="164" y="88" width="8" height="4" fill="#6ad5e7" />
        <rect x="176" y="88" width="6" height="4" fill="#d9a520" />
        {/* Auditorium glass bay */}
        <rect x="126" y="108" width="14" height="28" fill="#f4f6d2" opacity="0.9" />
        <rect x="146" y="108" width="28" height="28" fill="#6ad5e7" opacity="0.85" />
        <rect x="180" y="108" width="14" height="28" fill="#f4f6d2" opacity="0.9" />

        {/* Right Innovation Tower */}
        <rect x="226" y="86" width="66" height="62" fill="#112a60" />
        <rect x="226" y="82" width="66" height="4" fill="#a8e27c" />
        <rect x="236" y="96" width="12" height="10" fill="#6ad5e7" />
        <rect x="254" y="96" width="12" height="10" fill="#f4f6d2" />
        <rect x="272" y="96" width="12" height="10" fill="#d9a520" />
        <rect x="236" y="114" width="12" height="10" fill="#f4f6d2" />
        <rect x="254" y="114" width="12" height="10" fill="#a8e27c" />
        <rect x="272" y="114" width="12" height="10" fill="#6ad5e7" />

        {/* Courtyard lawn & stepped plaza */}
        <rect x="0" y="148" width="320" height="18" fill="#2d6346" />
        <rect x="108" y="148" width="104" height="52" fill="#223e6d" />
        <rect x="118" y="154" width="84" height="46" fill="#2b4c8a" />
        {/* Reflection pool */}
        <rect x="64" y="166" width="192" height="18" fill="#164a8a" />
        <rect x="96" y="170" width="28" height="4" fill="#6ad5e7" opacity="0.5" />
        <rect x="148" y="172" width="38" height="4" fill="#a8e27c" opacity="0.45" />
        <rect x="210" y="169" width="24" height="4" fill="#f4f6d2" opacity="0.5" />
        <rect x="0" y="184" width="320" height="16" fill="#061431" />

        {/* Pixel trees */}
        <rect x="12" y="136" width="12" height="12" fill="#4f9b5e" />
        <rect x="16" y="148" width="4" height="6" fill="#5c3c24" />
        <rect x="96" y="138" width="12" height="10" fill="#60b46e" />
        <rect x="100" y="148" width="4" height="6" fill="#5c3c24" />
        <rect x="208" y="136" width="12" height="12" fill="#4f9b5e" />
        <rect x="212" y="148" width="4" height="6" fill="#5c3c24" />
        <rect x="294" y="134" width="14" height="14" fill="#60b46e" />
        <rect x="299" y="148" width="4" height="6" fill="#5c3c24" />
      </svg>
    </div>
  );
}

export function EventPixelEmblem({ kind }: { kind: string }) {
  switch (kind) {
    case 'HACKATHON':
      return (
        <svg viewBox="0 0 24 24" className="w-12 h-12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="2" y="4" width="20" height="14" fill="#061431" />
          <rect x="3" y="5" width="18" height="12" fill="#163675" />
          <rect x="3" y="5" width="18" height="2" fill="#6ad5e7" />
          <rect x="6" y="9" width="2" height="2" fill="#a8e27c" />
          <rect x="8" y="11" width="2" height="2" fill="#a8e27c" />
          <rect x="6" y="13" width="2" height="2" fill="#a8e27c" />
          <rect x="12" y="13" width="5" height="2" fill="#f4f6d2" />
          <rect x="8" y="18" width="8" height="2" fill="#a8e27c" />
        </svg>
      );
    case 'AI':
      return (
        <svg viewBox="0 0 24 24" className="w-12 h-12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="6" y="6" width="12" height="12" fill="#061431" />
          <rect x="7" y="7" width="10" height="10" fill="#163675" />
          <rect x="9" y="9" width="6" height="6" fill="#6ad5e7" />
          <rect x="11" y="11" width="2" height="2" fill="#f4f6d2" />
          <rect x="8" y="3" width="2" height="3" fill="#a8e27c" />
          <rect x="14" y="3" width="2" height="3" fill="#a8e27c" />
          <rect x="8" y="18" width="2" height="3" fill="#a8e27c" />
          <rect x="14" y="18" width="2" height="3" fill="#a8e27c" />
          <rect x="3" y="8" width="3" height="2" fill="#d9a520" />
          <rect x="3" y="14" width="3" height="2" fill="#d9a520" />
          <rect x="18" y="8" width="3" height="2" fill="#d9a520" />
          <rect x="18" y="14" width="3" height="2" fill="#d9a520" />
        </svg>
      );
    case 'SPRINT':
      return (
        <svg viewBox="0 0 24 24" className="w-12 h-12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="12" y="2" width="4" height="4" fill="#d9a520" />
          <rect x="10" y="6" width="4" height="4" fill="#f4f6d2" />
          <rect x="8" y="10" width="8" height="2" fill="#d9a520" />
          <rect x="10" y="12" width="4" height="4" fill="#a8e27c" />
          <rect x="8" y="16" width="4" height="4" fill="#6ad5e7" />
          <rect x="6" y="19" width="4" height="3" fill="#f4f6d2" />
        </svg>
      );
    case 'ROBOTICS':
      return (
        <svg viewBox="0 0 24 24" className="w-12 h-12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="11" y="2" width="2" height="4" fill="#d9a520" />
          <rect x="10" y="1" width="4" height="2" fill="#a8e27c" />
          <rect x="5" y="6" width="14" height="10" fill="#163675" />
          <rect x="6" y="7" width="12" height="8" fill="#2b4c8a" />
          <rect x="8" y="9" width="3" height="3" fill="#6ad5e7" />
          <rect x="13" y="9" width="3" height="3" fill="#6ad5e7" />
          <rect x="9" y="13" width="6" height="1" fill="#a8e27c" />
          <rect x="7" y="16" width="10" height="5" fill="#061431" />
          <rect x="9" y="17" width="6" height="3" fill="#a8e27c" />
        </svg>
      );
    case 'CLOUD':
      return (
        <svg viewBox="0 0 24 24" className="w-12 h-12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="7" y="6" width="8" height="4" fill="#6ad5e7" />
          <rect x="4" y="10" width="16" height="6" fill="#f4f0e1" />
          <rect x="4" y="14" width="16" height="2" fill="#a7b6d6" />
          <rect x="6" y="18" width="2" height="3" fill="#a8e27c" />
          <rect x="11" y="18" width="2" height="4" fill="#d9a520" />
          <rect x="16" y="18" width="2" height="3" fill="#6ad5e7" />
        </svg>
      );
    case 'DESIGN':
      return (
        <svg viewBox="0 0 24 24" className="w-12 h-12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" fill="#061431" />
          <rect x="5" y="5" width="7" height="7" fill="#a8e27c" />
          <rect x="12" y="5" width="7" height="7" fill="#6ad5e7" />
          <rect x="5" y="12" width="7" height="7" fill="#d9a520" />
          <rect x="12" y="12" width="7" height="7" fill="#f4f0e1" />
        </svg>
      );
    case 'OPENSOURCE':
      return (
        <svg viewBox="0 0 24 24" className="w-12 h-12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="11" y="3" width="2" height="4" fill="#a8e27c" />
          <rect x="9" y="7" width="6" height="3" fill="#a8e27c" />
          <rect x="5" y="10" width="14" height="4" fill="#f4f6d2" />
          <rect x="7" y="14" width="10" height="3" fill="#d9a520" />
          <rect x="6" y="17" width="4" height="4" fill="#d9a520" />
          <rect x="14" y="17" width="4" height="4" fill="#d9a520" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className="w-12 h-12" shapeRendering="crispEdges" aria-hidden="true">
          <rect x="10" y="2" width="4" height="4" fill="#d9a520" />
          <rect x="6" y="6" width="12" height="12" fill="#6ad5e7" />
          <rect x="8" y="8" width="8" height="8" fill="#061431" />
          <rect x="10" y="10" width="4" height="4" fill="#a8e27c" />
          <rect x="2" y="10" width="4" height="4" fill="#f4f6d2" />
          <rect x="18" y="10" width="4" height="4" fill="#f4f6d2" />
          <rect x="10" y="18" width="4" height="4" fill="#d9a520" />
        </svg>
      );
  }
}
