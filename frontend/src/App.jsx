import React, { useRef, useState } from 'react';
import { FiArrowLeft, FiArrowRight, FiExternalLink, FiHeart, FiPlay, FiShare2 } from 'react-icons/fi';
import reels from './reels.json';
import './App.css';

const storageKey = 'worldchampions.saved';

function loadSaved() {
  try {
    const ids = JSON.parse(localStorage.getItem(storageKey) || '[]');
    return reels.filter(reel => Array.isArray(ids) && ids.includes(reel.id)).map(reel => reel.id);
  } catch {
    return [];
  }
}

function makeFeed() {
  const id = Number(new URLSearchParams(window.location.search).get('reel'));
  const first = reels.find(reel => reel.id === id) || reels.find(reel => reel.id === 13) || reels[0];
  const rest = reels.filter(reel => reel !== first);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [first, ...rest];
}

export default function App() {
  const [feed] = useState(makeFeed);
  const [saved, setSaved] = useState(loadSaved);
  const [onlySaved, setOnlySaved] = useState(false);
  const [index, setIndex] = useState(0);
  const [embed, setEmbed] = useState(false);
  const [notice, setNotice] = useState('');
  const touch = useRef(null);
  const list = onlySaved ? feed.filter(reel => saved.includes(reel.id)) : feed;
  const reel = list[index];
  const isSaved = saved.includes(reel.id);
  const original = `https://www.instagram.com/reel/${reel.shortcode}/`;
  const permalink = new URL(window.location.pathname, window.location.origin);
  permalink.searchParams.set('reel', reel.id);

  function move(delta) {
    setIndex((index + delta + list.length) % list.length);
    setNotice('');
  }

  function toggleSaved() {
    const next = isSaved ? saved.filter(id => id !== reel.id) : [...saved, reel.id];
    setSaved(next);
    if (onlySaved) {
      if (!next.length) {
        setOnlySaved(false);
        setIndex(feed.indexOf(reel));
      } else {
        setIndex(Math.min(index, next.length - 1));
      }
    }
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setNotice('');
    } catch {
      setNotice('Storage is unavailable. Changes will last for this visit.');
    }
  }

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, url: permalink.href });
        return;
      } catch (error) {
        if (error.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(permalink.href);
      setNotice('Reel link copied');
    } catch {
      setNotice(permalink.href);
    }
  }

  function onTouchEnd(event) {
    const end = event.changedTouches[0];
    if (!touch.current || !end) return;
    const dx = end.clientX - touch.current.clientX;
    const dy = end.clientY - touch.current.clientY;
    touch.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
  }

  return (
    <main
      onTouchStart={event => { touch.current = event.touches[0]; }}
      onTouchEnd={onTouchEnd}
      onTouchCancel={() => { touch.current = null; }}
    >
      <header>
        <div className="label"><span className="flag" /> T20 World Cup &nbsp; / &nbsp; 2024</div>
        <h1>World <em>champions.</em></h1>
        <p>Relive India’s win, one reel at a time.</p>
      </header>

      <section className="viewer" aria-label="Current reel">
        {embed ? (
          <iframe
            key={reel.id}
            title="Instagram reel"
            src={original + 'embed/'}
            allowFullScreen
            referrerPolicy="no-referrer"
          />
        ) : (
          <button className="poster" onClick={() => setEmbed(true)}>
            <img src={`./images/${reel.poster}`} alt="" />
            <span><FiPlay fill="currentColor" /> Watch reel</span>
          </button>
        )}
      </section>

      <section className="controls" aria-label="Reel controls">
        <div className="filters">
          <button aria-pressed={!onlySaved} onClick={() => { setOnlySaved(false); setIndex(feed.indexOf(reel)); setNotice(''); }}>
            All reels
          </button>
          <button disabled={!saved.length} aria-pressed={onlySaved} onClick={() => { setOnlySaved(true); setIndex(0); setNotice(''); }}>
            Saved ({saved.length})
          </button>
          <span aria-live="polite">{index + 1} / {list.length}</span>
        </div>
        <div className="actions">
          <button aria-label="Previous reel" onClick={() => move(-1)} disabled={list.length < 2}><FiArrowLeft /></button>
          <button className="next" onClick={() => move(1)} disabled={list.length < 2}>Next reel <FiArrowRight /></button>
          <button aria-label="Save reel" aria-pressed={isSaved} onClick={toggleSaved}><FiHeart fill={isSaved ? 'currentColor' : 'none'} /></button>
          <button aria-label="Share reel" onClick={share}><FiShare2 /></button>
        </div>
        <div role="status">{notice}</div>
        <a className="original" href={original} target="_blank" rel="noopener noreferrer">Open on Instagram <FiExternalLink /></a>
        <p>{embed ? 'If a reel is unavailable, try the original or skip ahead.' : 'Choose “Watch reel” to load the Instagram player.'}</p>
      </section>

      <footer>
        Curated by <a href="https://x.com/manan_0308">Manan Agarwal</a> · <a href="https://github.com/manan0308/cricket-highlights">Source code</a>
      </footer>
    </main>
  );
}
