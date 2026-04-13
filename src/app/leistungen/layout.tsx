import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Leistungen | PraxisNova AI',
  description: 'Alle Angebote von PraxisNova AI: KI-Potenzialrechner, KI-Quickcheck, KI-Autopilot und Workshops für Bau, Handwerk und Immobilien.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
