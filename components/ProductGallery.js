'use client';

import { useRef, useState } from 'react';

export default function ProductGallery({ images = [], alt = '' }) {
  const [i, setI] = useState(0);
  const trackRef = useRef(null);

  if (!images.length) return null;

  const handleMobileScroll = () => {
    const el = trackRef.current;
    if (!el || images.length <= 1) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    const ratio = el.scrollLeft / maxScroll;
    const nextIdx = Math.min(
      images.length - 1,
      Math.max(0, Math.round(ratio * (images.length - 1)))
    );
    if (nextIdx !== i) setI(nextIdx);
  };

  const scrollToSlide = (idx) => {
    setI(idx);
    const el = trackRef.current;
    if (!el) return;
    const slide = el.children[idx];
    if (slide) {
      el.scrollTo({
        left: slide.offsetLeft - el.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const barWidth = `${100 / images.length}%`;
  const barOffset = `${i * 100}%`;

  return (
    <div className="gal">
      {/* Desktop View: Unchanged Main Image + Clickable Thumbnails */}
      <div className="gal-desk">
        <div className="main">
          <img src={images[i]} alt={alt} />
        </div>
        {images.length > 1 && (
          <div className="th">
            {images.map((s, k) => (
              <button
                key={`${s}-${k}`}
                type="button"
                className={k === i ? 'on' : ''}
                onClick={() => setI(k)}
                aria-label={`View ${k + 1}`}
              >
                <img src={s} alt="" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Mobile View: Horizontal Swipe / Scroll Track + Progress Indicator Bar */}
      <div className="gal-mob">
        <div
          ref={trackRef}
          className="gal-mob-track"
          onScroll={handleMobileScroll}
          role="region"
          aria-label={`${alt} gallery`}
        >
          {images.map((s, k) => (
            <div
              key={`${s}-${k}`}
              className={`gal-mob-slide ${images.length === 1 ? 'single' : ''}`}
            >
              <img src={s} alt={k === 0 ? alt : `${alt} view ${k + 1}`} />
            </div>
          ))}
        </div>

        {images.length > 1 && (
          <div
            className="gal-mob-bar"
            role="tablist"
            aria-label="Gallery slide indicator"
          >
            <span
              className="gal-mob-bar-fill"
              style={{
                width: barWidth,
                transform: `translateX(${barOffset})`,
              }}
            />
            {images.map((s, k) => (
              <button
                key={`${s}-bar-${k}`}
                type="button"
                role="tab"
                aria-selected={k === i}
                aria-label={`Slide ${k + 1}`}
                className="gal-mob-bar-hit"
                onClick={() => scrollToSlide(k)}
              />
            ))}
          </div>
        )}
      </div>

      <style jsx>{`
        .gal-mob {
          display: none;
        }

        @media (max-width: 768px) {
          .gal-desk {
            display: none;
          }

          .gal-mob {
            display: block;
            width: 100%;
          }

          .gal-mob-track {
            display: flex;
            gap: 12px;
            overflow-x: auto;
            scroll-snap-type: x mandatory;
            scroll-behavior: smooth;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            padding-bottom: 4px;
          }

          .gal-mob-track::-webkit-scrollbar {
            display: none;
          }

          .gal-mob-slide {
            flex: 0 0 84%;
            scroll-snap-align: start;
            aspect-ratio: 1 / 1;
            border-radius: 16px;
            overflow: hidden;
            background: #ffffff;
            border: 1.5px solid var(--line, #f0d2bd);
            box-shadow: 0 6px 18px rgba(49, 25, 11, 0.06);
          }

          .gal-mob-slide.single {
            flex: 0 0 100%;
          }

          .gal-mob-slide img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
          }

          /* Bottom Segmented Progress Line Indicator */
          .gal-mob-bar {
            position: relative;
            display: flex;
            width: 100%;
            height: 3px;
            background: #ead5c5;
            border-radius: 999px;
            margin-top: 14px;
            overflow: visible;
          }

          .gal-mob-bar-fill {
            position: absolute;
            top: 0;
            left: 0;
            height: 100%;
            background: var(--dark, #31190b);
            border-radius: 999px;
            transition: transform 0.25s ease;
            pointer-events: none;
          }

          .gal-mob-bar-hit {
            flex: 1;
            height: 20px;
            margin-top: -8px;
            background: transparent;
            border: 0;
            padding: 0;
            cursor: pointer;
          }
        }
      `}</style>
    </div>
  );
}