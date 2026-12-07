'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { HERO_SLIDES } from '@/lib/data';
import Icon from './Icon';

/* Luminous copper-amber light wave scoped strictly to the open left margin (never over text or product) */
function HeroLightWaves() {
  return (
    <svg
      className="hx-waves"
      viewBox="0 0 1440 420"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id="hxAmbientGlow" cx="16%" cy="55%" r="42%">
          <stop offset="0%" stopColor="#8c3b0e" stopOpacity="0.55" />
          <stop offset="55%" stopColor="#4c1f08" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#1b0a02" stopOpacity="0" />
        </radialGradient>

        <linearGradient id="hxWaveCore" x1="0%" y1="100%" x2="46%" y2="25%">
          <stop offset="0%" stopColor="#eb5e01" stopOpacity="0" />
          <stop offset="28%" stopColor="#ff8826" stopOpacity="0.72" />
          <stop offset="58%" stopColor="#ffe7b3" stopOpacity="0.92" />
          <stop offset="85%" stopColor="#f57c1f" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#eb5e01" stopOpacity="0" />
        </linearGradient>

        <linearGradient id="hxWaveRibbon" x1="0%" y1="95%" x2="48%" y2="30%">
          <stop offset="0%" stopColor="#c94b00" stopOpacity="0" />
          <stop offset="35%" stopColor="#f79433" stopOpacity="0.4" />
          <stop offset="72%" stopColor="#ffcf87" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#c94b00" stopOpacity="0" />
        </linearGradient>

        <filter id="hxWaveBlur" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="5" />
        </filter>

        <filter id="hxSoftGlow" x="-10%" y="-10%" width="120%" height="120%">
          <feGaussianBlur stdDeviation="12" />
        </filter>
      </defs>

      {/* Warm atmospheric radial glow on the far left */}
      <rect width="1440" height="420" fill="url(#hxAmbientGlow)" />

      {/* Broad soft outer light aura sweeping along the lower-left curve */}
      <path
        d="M -40 410 C 95 375, 210 345, 360 355 C 475 362, 560 390, 640 425"
        stroke="url(#hxWaveCore)"
        strokeWidth="18"
        filter="url(#hxSoftGlow)"
        opacity="0.55"
      />

      {/* Secondary translucent ribbon along bottom-left */}
      <path
        d="M -60 425 C 85 390, 225 365, 385 375 C 495 382, 575 405, 650 432"
        stroke="url(#hxWaveRibbon)"
        strokeWidth="7"
        filter="url(#hxWaveBlur)"
      />

      {/* Fine lower filament wave */}
      <path
        d="M -20 432 C 115 398, 240 378, 395 388 C 495 395, 565 412, 625 435"
        stroke="url(#hxWaveRibbon)"
        strokeWidth="1.8"
        opacity="0.65"
      />

      {/* Primary bright gold energy streak tucked neatly below the CTA */}
      <path
        d="M -40 410 C 95 375, 210 345, 360 355 C 475 362, 560 390, 640 425"
        stroke="url(#hxWaveCore)"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function HeroSlider() {
  const [i, setI] = useState(0);

  // Track the previous slide so its zoom keeps running while it fades out
  const lastI = useRef(0);
  const prevI = useRef(-5);

  if (lastI.current !== i) {
    prevI.current = lastI.current;
    lastI.current = i;
  }

  // Restarts the timer whenever the slide changes (including dot clicks)
  useEffect(() => {
    const t = setTimeout(
      () => setI((v) => (v + 1) % HERO_SLIDES.length),
      5500
    );

    return () => clearTimeout(t);
  }, [i]);

  return (
    <div className="hx-outer">
      <section className="hx-card" aria-roledescription="carousel">
        {/* Flowing luminous wave backdrop scoped away from text and product */}
        <HeroLightWaves />

        {HERO_SLIDES.map((s, k) => {
          const slideImg = k === 2 ? '/images/third-hero.png' : s.img;

          return (
            <div
              key={k}
              className={`hx-slide ${k === i ? 'on' : ''} ${
                k === prevI.current ? 'prev' : ''
              }`}
              aria-hidden={k !== i}
            >
              {/* Full-height right-aligned image wrapper with soft left feather */}
              <div className="hx-img-wrap">
                <img src={slideImg} alt="" className="hx-img" />
              </div>

              <div className="hx-shade" />

              <div className="hx-inner">
                <div className="hx-content">
                  <h2 className="hx-title">
                    {s.title}
                    <span className="hx-accent">{s.accent}</span>
                  </h2>

                  {/* Golden curved swoosh matching reference design */}
                  <svg
                    className="hx-swoosh"
                    viewBox="0 0 360 18"
                    fill="none"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`hxGrad-${k}`} x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" stopColor="#d9771e" stopOpacity="0.2" />
                        <stop offset="50%" stopColor="#f7b24d" stopOpacity="1" />
                        <stop offset="100%" stopColor="#d9771e" stopOpacity="0.2" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 4 15 Q 180 1 356 15 Q 180 6 4 15 Z"
                      fill={`url(#hxGrad-${k})`}
                    />
                  </svg>

                  <p className="hx-text">{s.text}</p>

                  <Link
                    href="/products"
                    className="hx-cta"
                    tabIndex={k === i ? 0 : -1}
                  >
                    <span>Explore Products</span>
                    <Icon name="right" size={16} className="" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        <div className="hx-dots">
          {HERO_SLIDES.map((_, k) => (
            <button
              key={k}
              className={k === i ? 'on' : ''}
              onClick={() => setI(k)}
              aria-label={`Slide ${k + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ===== ZOOM EFFECT & SEAMLESS BLEND (global so keyframes can never be scoped away) ===== */}
      <style jsx global>{`
        @keyframes hxKenBurns {
          0% {
            transform: scale(1) translate3d(0, 0, 0);
            filter: brightness(0.97) saturate(1.04);
          }
          100% {
            transform: scale(1.05) translate3d(-0.5%, 0, 0);
            filter: brightness(1.04) saturate(1.1);
          }
        }

        @keyframes hxWaveDrift {
          0% {
            transform: translate3d(0, 0, 0);
            opacity: 0.85;
          }
          50% {
            transform: translate3d(0.6%, -1%, 0);
            opacity: 1;
          }
          100% {
            transform: translate3d(0, 0, 0);
            opacity: 0.85;
          }
        }

        @keyframes hxRise {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes hxGrow {
          from {
            opacity: 0;
            transform: scaleX(0);
          }
          to {
            opacity: 1;
            transform: scaleX(1);
          }
        }

        .hx-outer .hx-waves {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 0;
          pointer-events: none;
          animation: hxWaveDrift 9s ease-in-out infinite;
        }

        /* Full-height right-aligned image container with soft left fade so no border shows */
        .hx-outer .hx-img-wrap {
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          width: 74%;
          height: 100%;
          overflow: hidden;
          -webkit-mask-image: linear-gradient(
            90deg,
            transparent 0%,
            rgba(0, 0, 0, 0.3) 14%,
            rgba(0, 0, 0, 0.85) 28%,
            #000000 42%
          );
          mask-image: linear-gradient(
            90deg,
            transparent 0%,
            rgba(0, 0, 0, 0.3) 14%,
            rgba(0, 0, 0, 0.85) 28%,
            #000000 42%
          );
        }

        .hx-outer .hx-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          object-position: right center;
          display: block;
          transform-origin: 85% 50%;
          will-change: transform;
          backface-visibility: hidden;
        }

        /* runs for the active slide and keeps going while it fades out */
        .hx-outer .hx-slide.on .hx-img,
        .hx-outer .hx-slide.prev .hx-img {
          animation: hxKenBurns 8s linear forwards;
        }

        /* staggered text entrance on the active slide */
        .hx-outer .hx-slide.on .hx-title {
          animation: hxRise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) 0.2s both;
        }
        .hx-outer .hx-slide.on .hx-swoosh {
          transform-origin: left center;
          animation: hxGrow 0.65s ease 0.55s both;
        }
        .hx-outer .hx-slide.on .hx-text {
          animation: hxRise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) 0.65s both;
        }
        .hx-outer .hx-slide.on .hx-cta {
          animation: hxRise 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) 0.9s backwards;
        }

        /* Mobile View (<= 768px): Unchanged */
        @media (max-width: 768px) {
          @keyframes hxKenBurnsMobile {
            0% {
              transform: scale(1) translate3d(0, 0, 0);
              filter: brightness(0.95) saturate(1.02);
            }
            100% {
              transform: scale(1.08) translate3d(-1%, 0, 0);
              filter: brightness(1.04) saturate(1.12);
            }
          }

          .hx-outer .hx-waves {
            display: none;
          }

          .hx-outer .hx-img-wrap {
            inset: 0;
            left: 0;
            width: 100%;
            -webkit-mask-image: none;
            mask-image: none;
          }

          .hx-outer .hx-img {
            object-position: 75% center;
            transform-origin: 78% 50%;
          }

          .hx-outer .hx-slide.on .hx-img,
          .hx-outer .hx-slide.prev .hx-img {
            animation: hxKenBurnsMobile 8s linear forwards;
          }
        }
      `}</style>

      <style jsx>{`
        .hx-outer {
          width: 100%;
          background: var(--cream, #faf4ee);
          box-sizing: border-box;
        }

        .hx-card {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 4.2;
          min-height: 290px;
          max-height: 430px;
          overflow: hidden;
          background: radial-gradient(
            ellipse at 25% 50%,
            #4a1d07 0%,
            #260f04 55%,
            #140702 100%
          );
          border-bottom: 2px solid #5a3219;
        }

        .hx-slide {
          position: absolute;
          inset: 0;
          z-index: 1;
          opacity: 0;
          visibility: hidden;
          transition: opacity 0.8s ease, visibility 0.8s;
        }

        .hx-slide.on {
          opacity: 1;
          visibility: visible;
        }

        .hx-slide.prev {
          visibility: visible;
        }

        /* Clean dark backdrop behind the text so the light wave never interferes with readability */
        .hx-shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            90deg,
            rgba(20, 8, 2, 0.78) 0%,
            rgba(28, 11, 3, 0.56) 34%,
            rgba(28, 11, 3, 0.14) 50%,
            rgba(0, 0, 0, 0) 66%
          );
        }

        .hx-inner {
          position: relative;
          z-index: 2;
          max-width: 1200px;
          height: 100%;
          margin: 0 auto;
          padding: 0 28px;
          display: flex;
          align-items: center;
        }

        .hx-content {
          max-width: min(580px, 56%);
          color: #fff;
        }

        .hx-title {
          margin: 0;
          font-size: clamp(24px, 3.1vw, 42px);
          font-weight: 700;
          line-height: 1.12;
          letter-spacing: -0.015em;
          color: #ffffff;
          text-shadow: 0 2px 10px rgba(0, 0, 0, 0.45);
        }

        .hx-accent {
          display: block;
          color: #f3a646;
        }

        .hx-swoosh {
          display: block;
          width: min(330px, 85%);
          height: 13px;
          margin: 8px 0 10px;
        }

        .hx-text {
          margin: 0 0 18px;
          font-size: clamp(13px, 1vw, 15px);
          line-height: 1.5;
          color: #f7eadc;
          max-width: 540px;
          text-shadow: 0 1px 6px rgba(0, 0, 0, 0.5);
        }

        :global(.hx-cta) {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 10px 22px;
          background: linear-gradient(180deg, #f27a1a 0%, #c9500a 100%);
          border: 1px solid #f59c42;
          color: #ffffff;
          font-size: 14px;
          font-weight: 700;
          text-decoration: none;
          white-space: nowrap;
          border-radius: 8px;
          box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
          transition: filter 0.2s ease, transform 0.2s ease,
            box-shadow 0.2s ease;
        }

        :global(.hx-cta:hover) {
          filter: brightness(1.08);
          transform: translateY(-2px);
          box-shadow: 0 10px 22px rgba(235, 94, 1, 0.4);
        }

        .hx-dots {
          position: absolute;
          bottom: 10px;
          left: 50%;
          transform: translateX(-50%);
          z-index: 4;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 8px;
        }

        .hx-dots button {
          width: 9px;
          height: 9px;
          padding: 0;
          border: 0;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.5);
          cursor: pointer;
          transition: width 0.3s ease, background 0.3s ease;
        }

        .hx-dots button.on {
          width: 26px;
          background: var(--orange, #eb5e01);
        }

        @media (max-width: 1024px) {
          .hx-card {
            aspect-ratio: 16 / 5.4;
            min-height: 270px;
          }

          .hx-content {
            max-width: 64%;
          }
        }

        @media (max-width: 768px) {
          .hx-card {
            aspect-ratio: auto;
            height: 340px;
            min-height: 0;
            background: #231005;
          }

          .hx-shade {
            background: linear-gradient(
              180deg,
              rgba(28, 12, 4, 0.9) 0%,
              rgba(44, 20, 7, 0.72) 55%,
              rgba(28, 12, 4, 0.38) 100%
            );
          }

          .hx-inner {
            padding: 20px 18px 34px;
          }

          .hx-content {
            max-width: 100%;
          }

          .hx-title {
            font-size: clamp(22px, 6.2vw, 30px);
          }

          .hx-swoosh {
            width: min(250px, 78%);
            height: 11px;
            margin: 6px 0 8px;
          }

          .hx-text {
            font-size: 13px;
            line-height: 1.45;
            margin-bottom: 14px;
          }

          :global(.hx-cta) {
            padding: 9px 18px;
            font-size: 13.5px;
          }
        }
      `}</style>
    </div>
  );
}