/**
 * Vier Arbeitsformate der PraxisNova AI, Reihenfolge der Customer Journey.
 * Wird in "So arbeiten wir"-Section der Homepage und auf Sub-Pages genutzt.
 */
export type WorkFormatIcon = 'workshop' | 'audit' | 'dfy' | 'retainer';

export type WorkFormat = {
  id: string;
  icon: WorkFormatIcon;
  titleKey: string;
  bodyKey: string;
  linkLabelKey: string;
  href: string;
};

export const WORK_FORMATS: WorkFormat[] = [
  {
    id: 'workshop',
    icon: 'workshop',
    titleKey: 'work.workshop.title',
    bodyKey: 'work.workshop.body',
    linkLabelKey: 'work.workshop.link',
    href: '/workshops',
  },
  {
    id: 'audit',
    icon: 'audit',
    titleKey: 'work.audit.title',
    bodyKey: 'work.audit.body',
    linkLabelKey: 'work.audit.link',
    href: '/ki-audit',
  },
  {
    id: 'dfy',
    icon: 'dfy',
    titleKey: 'work.dfy.title',
    bodyKey: 'work.dfy.body',
    linkLabelKey: 'work.dfy.link',
    href: '/automatisierung',
  },
  {
    id: 'retainer',
    icon: 'retainer',
    titleKey: 'work.retainer.title',
    bodyKey: 'work.retainer.body',
    linkLabelKey: 'work.retainer.link',
    href: '/retainer',
  },
];
