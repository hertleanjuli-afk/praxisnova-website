import type { Metadata } from 'next';
import ReferenzenClient from './ReferenzenClient';

export const metadata: Metadata = {
  title: 'Referenzen, Kundenprojekte, PraxisNova AI',
  description: 'Dokumentierte Beratungs- und Automatisierungsprojekte von PraxisNova AI. Aktuell eine Referenz, anonymisiert, weitere folgen.',
};

export default function ReferenzenPage() {
  return <ReferenzenClient />;
}
