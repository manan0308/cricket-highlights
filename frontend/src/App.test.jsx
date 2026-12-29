// @vitest-environment jsdom
import React from 'react';
import { render, screen, fireEvent, cleanup, waitFor } from '@testing-library/react';
import { describe, it, afterEach, expect, vi } from 'vitest';
import App from './App';
import reels from './reels.json';

const click = name => fireEvent.click(screen.getByRole('button', { name }));
const original = () => screen.getByRole('link', { name: 'Open on Instagram' }).href;

afterEach(() => {
  cleanup();
  localStorage.clear();
  window.history.replaceState({}, '', '/');
  vi.restoreAllMocks();
});

describe('Reel feed', () => {
  it('cycles through the entire collection without repeating, with no embed until requested', () => {
    render(<App />);
    const first = original();
    const visited = new Set();
    for (let i = 0; i < reels.length; i++) {
      visited.add(original());
      click('Next reel');
    }
    expect(visited.size).toBe(reels.length);
    expect(original()).toBe(first);
    expect(screen.queryByTitle('Instagram reel')).toBeNull();
    click('Watch reel');
    expect(screen.getByTitle('Instagram reel').src).toBe(first + 'embed/');
    click('Next reel');
    expect(screen.getByTitle('Instagram reel').src).toBe(original() + 'embed/');
    click('Previous reel');
    expect(original()).toBe(first);
  });

  it('preserves a share link under a subpath', async () => {
    window.history.replaceState({}, '', '/champions/?reel=6');
    const share = vi.fn();
    Object.defineProperty(navigator, 'share', { value: share, configurable: true });
    render(<App />);
    expect(original()).toContain(reels.find(item => item.id === 6).shortcode);
    click('Share reel');
    await waitFor(() => expect(share).toHaveBeenCalledWith(expect.objectContaining({ url: window.location.href })));
    delete navigator.share;
  });

  it('keeps favourites between visits and can remove the last saved reel', () => {
    const { unmount } = render(<App />);
    const first = original();
    click('Save reel');
    unmount();
    render(<App />);
    click('Next reel');
    click('Saved (1)');
    expect(original()).toBe(first);
    click('Save reel');
    expect(screen.getByRole('button', { name: 'Saved (0)' }).disabled).toBe(true);
    expect(original()).toBe(first);
  });

  it('handles a swipe and damaged local storage', () => {
    localStorage.setItem('worldchampions.saved', 'corrupt');
    render(<App />);
    const first = original();
    const main = screen.getByRole('main');
    fireEvent.touchStart(main, { touches: [{ clientX: 240, clientY: 30 }] });
    fireEvent.touchEnd(main, { changedTouches: [{ clientX: 40, clientY: 60 }] });
    expect(original()).not.toBe(first);
    click('Previous reel');
    expect(original()).toBe(first);
  });
});
