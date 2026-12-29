import { it, expect, beforeAll, afterAll } from 'vitest';
import { once } from 'node:events';
import { existsSync } from 'node:fs';
import app from './server.js';
import reels from '../frontend/src/reels.json';

let server;
let url;

beforeAll(async () => {
  server = app.listen(0, '127.0.0.1');
  await once(server, 'listening');
  url = 'http://127.0.0.1:' + server.address().port;
});
afterAll(() => server.close());

it('serves the original API and only lists reels with local posters', async () => {
  expect(await (await fetch(url + '/health')).json()).toEqual({ status: 'OK' });
  expect(await (await fetch(url + '/api/video-count')).json()).toEqual({ count: reels.length });
  expect((await fetch(url + '/api/video?videoId=invalid')).status).toBe(404);
  for (const { id, shortcode, poster } of reels) {
    expect(existsSync('frontend/public/images/' + poster)).toBe(true);
    expect(shortcode).toMatch(/^[\w-]+$/);
    const response = await fetch(url + '/api/video?videoId=' + id);
    expect(await response.json()).toMatchObject({ id, url: 'https://www.instagram.com/reel/' + shortcode + '/' });
  }
});
