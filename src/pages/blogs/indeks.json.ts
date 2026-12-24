// Indeks pencarian artikel bahasa Indonesia (/blogs/indeks.json). Penjelasan: src/lib/indeks-artikel.ts
import type { APIRoute } from 'astro';
import { buatIndeks } from '../../lib/indeks-artikel';

export const GET: APIRoute = () => buatIndeks('id');
