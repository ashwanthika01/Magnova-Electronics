'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import Icon from './Icon';
import { PRODUCTS } from '@/lib/data';

export default function ProfileCarousel() {
  const items = [PRODUCTS[4], PRODUCTS[1], PRODUCTS[2], PRODUCTS[3], PRODUCTS[0]].filter(Boolean);
  const n = items.length;

  const [start, setStart] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = () => setStart((v) => (v + 1) % n);
  const prev = () => setStart((v) => (v + n - 1) % n);

  useEffect(() => {
    if (paused || n <= 1) return;
    const t = setTimeout(() => setStart((v) => (v + 1) % n), 3500);
    return () => clearTimeout(t);
  }, [start, paused, n]);

  const visibleItems = Array.from({ length: Math.min(4, n) }, (_, idx) => {
    const prod = items[(start + idx) % n];
    return { prod, key: `${prod.slug || idx}-${idx}` };
  });

  return (
    <div
      className="pf-box"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pf-grid">
        {/* Left: 4 Large Circular Product Cards with < > Chevrons */}
        <div className="pf-carousel">
          <button
            type="button"
            className="pf-arrow"
            onClick={prev}
            aria-label="Previous product"
          >
            <Icon name="left" size={30} className="" />
          </button>

          <div className="pf-circles">
            {visibleItems.map(({ prod, key }, idx) => (
              <Link
                key={key}
                href={`/products/${prod.slug}`}
                className={`pf-circ pf-slot-${idx + 1}`}
                aria-label={prod.name}
                title={prod.name}
              >
                <img
                  src={prod.card || prod.image}
                  alt={prod.name}
                  draggable={false}
                />
              </Link>
            ))}
          </div>

          <button
            type="button"
            className="pf-arrow"
            onClick={next}
            aria-label="Next product"
          >
            <Icon name="right" size={30} className="" />
          </button>
        </div>

        {/* Right: Vertical Orange Divider + Larger "Our Profile" Block */}
        <div className="pf-right">
          <h3>Our Profile</h3>
          <p>
            Magnova is a trusted manufacturer of high-quality magnetic components
            for industrial, renewable and power electronics applications.
          </p>
          <Link href="/profile" className="pf-btn">
            <span>Know More</span>
            <Icon name="right" size={18} className="" />
          </Link>
        </div>
      </div>

      <style jsx>{`
        .pf-box {
          width: 100%;
          padding: 8px 0 14px;
        }

        .pf-grid {
          display: grid;
          grid-template-columns: 1.9fr 1fr;
          gap: 36px;
          align-items: center;
          width: 100%;
        }

        .pf-carousel {
          display: flex;
          align-items: center;
          gap: 14px;
          width: 100%;
        }

        .pf-arrow {
          flex: 0 0 auto;
          width: 42px;
          height: 42px;
          display: grid;
          place-items: center;
          background: transparent;
          border: 0;
          color: var(--orange, #eb5e01);
          cursor: pointer;
          border-radius: 50%;
          transition: background 0.2s ease, transform 0.2s ease;
        }

        .pf-arrow:hover {
          background: #fff1e6;
          transform: scale(1.12);
        }

        .pf-circles {
          flex: 1;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          align-items: center;
        }

        :global(.pf-circ) {
          width: 100%;
          aspect-ratio: 1 / 1;
          border-radius: 50%;
          background: #ffffff;
          border: 1.5px solid #f0d2bd;
          box-shadow: 0 8px 22px rgba(77, 16, 15, 0.09);
          display: grid;
          place-items: center;
          padding: 12%;
          overflow: hidden;
          transition: transform 0.28s ease, box-shadow 0.28s ease,
            border-color 0.28s ease;
        }

        :global(.pf-circ:hover) {
          transform: translateY(-5px);
          border-color: var(--orange, #eb5e01);
          box-shadow: 0 14px 28px rgba(235, 94, 1, 0.18);
        }

        :global(.pf-circ img) {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          transition: transform 0.35s ease;
        }

        :global(.pf-circ:hover img) {
          transform: scale(1.07);
        }

        .pf-right {
          border-left: 2px solid #e09a63;
          padding-left: 34px;
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .pf-right h3 {
          margin: 0 0 12px;
          font-size: clamp(28px, 2.4vw, 34px);
          font-weight: 700;
          color: var(--brown, #7a2a0c);
        }

        .pf-right p {
          margin: 0 0 22px;
          font-size: clamp(15.5px, 1.15vw, 17px);
          line-height: 1.65;
          color: var(--text, #2a1a12);
        }

        :global(.pf-btn) {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          padding: 12px 26px;
          background: #ffffff;
          border: 1.5px solid #e09a63;
          border-radius: 9px;
          color: var(--brown, #7a2a0c);
          font-size: 16px;
          font-weight: 700;
          text-decoration: none;
          box-shadow: 0 3px 10px rgba(77, 16, 15, 0.07);
          transition: background 0.2s ease, border-color 0.2s ease,
            color 0.2s ease, transform 0.2s ease;
        }

        :global(.pf-btn:hover) {
          background: var(--orange, #eb5e01);
          border-color: var(--orange, #eb5e01);
          color: #ffffff;
          transform: translateY(-2px);
        }

        @media (max-width: 1080px) {
          .pf-grid {
            grid-template-columns: 1.6fr 1fr;
            gap: 26px;
          }

          .pf-circles {
            grid-template-columns: repeat(3, 1fr);
            gap: 16px;
          }

          :global(.pf-slot-4) {
            display: none;
          }
        }

        @media (max-width: 820px) {
          .pf-grid {
            grid-template-columns: 1fr;
            gap: 28px;
          }

          .pf-circles {
            grid-template-columns: repeat(3, 1fr);
            gap: 14px;
          }

          :global(.pf-slot-4) {
            display: none;
          }

          .pf-right {
            border-left: 0;
            border-top: 2px solid #e09a63;
            padding-left: 0;
            padding-top: 24px;
          }
        }

        @media (max-width: 540px) {
          .pf-carousel {
            gap: 6px;
          }

          .pf-arrow {
            width: 34px;
            height: 34px;
          }

          .pf-circles {
            grid-template-columns: repeat(2, 1fr);
            gap: 14px;
          }

          :global(.pf-slot-3),
          :global(.pf-slot-4) {
            display: none;
          }

          .pf-right h3 {
            font-size: 26px;
          }

          .pf-right p {
            font-size: 15px;
          }

          :global(.pf-btn) {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}