// Indeks pencarian artikel bahasa Inggris (/en/blog/indeks.json). Penjelasan: src/lib/indeks-artikel.ts
import type { APIRoute } from 'astro';
import { buatIndeks } from '../../../lib/indeks-artikel';

export const GET: APIRoute = () => buatIndeks('en');
