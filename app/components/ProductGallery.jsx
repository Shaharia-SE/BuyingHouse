'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { products, labels } from './products-data';
const filters = [
  { key: 'all', label: 'All' },
  { key: 'padding', label: 'Padding & Down' },
  { key: 'outdoor', label: 'Outdoor Wear' },
  { key: 'rain', label: 'Rain Wear' },
  { key: 'snow', label: 'Snow & Ski' },
  { key: 'swim', label: 'Swim Shorts' },
  { key: 'bags', label: 'Bags' },
];
export default function ProductGallery() {
  const [filter, setFilter] = useState('all');
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [idx, setIdx] = useState(0);
  const [thumb, setThumb] = useState(0);
  const lastFocus = useRef(null);
  const closeBtn = useRef(null);
  const touchX = useRef(null);
  const list = filter === 'all' ? products : products.filter((p) => p.category === filter);
  const current = list[idx] ?? list[0];
  useEffect(() => setMounted(true), []);
  const show = useCallback(
    (i) => {
      setIdx((i + list.length) % list.length);
      setThumb(0);
    },
    [list.length],
  );
  const openLb = (i) => {
    lastFocus.current = document.activeElement;
    show(i);
    setOpen(true);
  };
  const closeLb = useCallback(() => {
    setOpen(false);
    lastFocus.current?.focus();
  }, []);
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    if (open) closeBtn.current?.focus();
    return () => document.body.classList.remove('no-scroll');
  }, [open]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') show(idx - 1);
      if (e.key === 'ArrowRight') show(idx + 1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, idx, show, closeLb]);
  const lightbox = (
    <div
      className={'lightbox' + (open ? ' open' : '')}
      role="dialog"
      aria-modal="true"
      aria-label="Product details"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLb();
      }}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const d = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(d) > 60) show(idx + (d < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="lb-panel">
        <button className="lb-close" aria-label="Close" ref={closeBtn} onClick={closeLb}>
          <i className="fas fa-times"></i>
        </button>
        <div className="lb-media">
          <button className="lb-nav lb-prev" aria-label="Previous product" onClick={() => show(idx - 1)}>
            <i className="fas fa-chevron-left"></i>
          </button>
          <img src={current.imgs[thumb]} alt={current.title} />
          <button className="lb-nav lb-next" aria-label="Next product" onClick={() => show(idx + 1)}>
            <i className="fas fa-chevron-right"></i>
          </button>
          <div className="lb-thumbs">
            {current.imgs.length > 1 &&
              current.imgs.map((src, k) => (
                <button
                  key={src}
                  className={k === thumb ? 'on' : ''}
                  aria-label={'View ' + (k + 1)}
                  onClick={() => setThumb(k)}
                >
                  <img src={src} alt="" />
                </button>
              ))}
          </div>
        </div>
        <div className="lb-body">
          <span className="product-tag">{labels[current.category]}</span>
          <h3>{current.title}</h3>
          <p>{current.desc}</p>
          <Link className="btn" href="/contact">
            Request a quote
          </Link>
        </div>
      </div>
    </div>
  );
  return (
    <>
      <div className="products-filter" id="filterButtons">
        {filters.map((f) => (
          <button
            key={f.key}
            className={'filter-btn' + (filter === f.key ? ' active' : '')}
            data-filter={f.key}
            onClick={() => {
              setFilter(f.key);
              setIdx(0);
            }}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="products-grid" id="productGrid">
        {list.map((p, i) => (
          <div
            key={filter + '-' + p.title}
            className="product-card"
            tabIndex={0}
            role="button"
            aria-label={'View ' + p.title}
            style={{ animationDelay: Math.min(i, 12) * 0.04 + 's' }}
            onClick={() => openLb(i)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openLb(i);
              }
            }}
          >
            <div className={'product-img' + (p.imgs[1] ? ' has-alt' : '')}>
              <img src={p.imgs[0]} alt={p.title} loading="lazy" decoding="async" />
              {p.imgs[1] && <img className="alt" src={p.imgs[1]} alt="" loading="lazy" decoding="async" />}
            </div>
            <div className="product-info">
              <h4>{p.title}</h4>
              <p>{p.desc}</p>
              <span className="product-tag">{labels[p.category]}</span>
            </div>
          </div>
        ))}
      </div>
      {mounted && createPortal(lightbox, document.body)}
    </>
  );
}
