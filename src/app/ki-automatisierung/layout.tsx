import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'KI-Automatisierung | PraxisNova AI',
  description: 'Was ist KI-Automatisierung? Konkrete Beispiele und Use Cases für Immobilien, Handwerk und Bauunternehmen. Vorher-Nachher-Vergleiche und Einsparungen.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
