// Wandelt einfaches HTML aus den Seitendaten (<a href>, <strong>, <br>) in reines Markdown für llms.txt um.
import { site } from '../data/site.js';
export const md = (s) => String(s)
  .replace(/<a\s+[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/gi, (_, h, t) => `[${t}](${h.startsWith('/') ? site.url + h : h})`)
  .replace(/<\/?(strong|b)>/gi, '**')
  .replace(/<\/?(em|i)>/gi, '*')
  .replace(/<br\s*\/?>/gi, '\n')
  .replace(/<[^>]+>/g, '');
