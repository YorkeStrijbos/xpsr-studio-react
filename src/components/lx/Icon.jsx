import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Briefcase,
  Building,
  Building2,
  Camera,
  Clock,
  Dumbbell,
  Factory,
  Handshake,
  HardHat,
  HeartPulse,
  Instagram,
  Linkedin,
  ListChecks,
  Mail,
  MapPin,
  Megaphone,
  Music2,
  Package,
  PartyPopper,
  Phone,
  Plane,
  Play,
  Rocket,
  Share2,
  ShoppingBag,
  Sparkles,
  Target,
  TentTree,
  Ticket,
  TrendingUp,
  Truck,
  Users,
  UtensilsCrossed,
  Video,
  Wrench,
} from 'lucide-react';

// Alleen de iconen die het lichte thema gebruikt (een namespace-import zou heel Lucide in de bundel zetten).
const ICONS = { ArrowRight, ArrowUpRight, BadgeCheck, Briefcase, Building, Building2, Camera, Clock, Dumbbell, Factory, Handshake, HardHat, HeartPulse, Instagram, Linkedin, ListChecks, Mail, MapPin, Megaphone, Music2, Package, PartyPopper, Phone, Plane, Play, Rocket, Share2, ShoppingBag, Sparkles, Target, TentTree, Ticket, TrendingUp, Truck, Users, UtensilsCrossed, Video, Wrench };

/*
 * Iconen voor het lichte thema: één set (Lucide), stroke 1.5. size="text" (20px, in tekst en chips) of "tile"
 * (24px, in een tegel van 40px). Iconen vervangen zinnen, dus ze krijgen geen eigen label: de tekst ernaast zegt het.
 * Nieuw icoon: importeren en aan ICONS toevoegen.
 */
export default function Icon({ name, size = 'text', className = '' }) {
  const C = ICONS[name];
  if (!C) throw new Error(`Onbekend icoon: ${name} (voeg het toe aan ICONS in lx/Icon.jsx)`);
  const px = size === 'tile' ? 24 : 20;
  const svg = <C size={px} strokeWidth={1.5} aria-hidden="true" focusable="false" className={size === 'tile' ? '' : className} />;
  return size === 'tile' ? <span className={`lx-tile ${className}`}>{svg}</span> : svg;
}

/** Chip: icoon met een paar woorden. */
export function Chip({ icon, children, className = '' }) {
  return (
    <span className={`lx-chip ${className}`}>
      {icon && <Icon name={icon} />}
      {children}
    </span>
  );
}
