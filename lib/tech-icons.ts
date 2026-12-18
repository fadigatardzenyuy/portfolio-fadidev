import type { ComponentType } from 'react';
import {
  SiDjango,
  SiExpress,
  SiGooglemaps,
  SiJavascript,
  SiLeaflet,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiSupabase,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';

/** Logo per technology, shared by the homepage chips and the Services stack list. */
export const TECH_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  'Next.js': SiNextdotjs,
  React: SiReact,
  'Tailwind CSS': SiTailwindcss,
  TypeScript: SiTypescript,
  'Django REST Framework': SiDjango,
  Express: SiExpress,
  'Google Maps API': SiGooglemaps,
  JavaScript: SiJavascript,
  Leaflet: SiLeaflet,
  PostgreSQL: SiPostgresql,
  PostGIS: SiPostgresql,
  Supabase: SiSupabase,
};
