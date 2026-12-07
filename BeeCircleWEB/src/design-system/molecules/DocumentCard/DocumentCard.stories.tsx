import preview from '#storybook/preview';
import { DocumentCard } from './DocumentCard';

const meta = preview.meta({
  title: 'Molecules/DocumentCard',
  component: DocumentCard,
  args: {
    name: 'Circle statute',
    category: 'Organisational document',
    fileType: 'PDF',
    sizeBytes: 1258291,
    addedAt: '2026-11-20',
    href: '#circle-statute',
  },
});

export const Default = meta.story({});
export const SmallFile = meta.story({
  args: { name: 'Attendance list', category: 'Meetings', fileType: 'XLSX', sizeBytes: 18432 },
});
export const Dark = meta.story({ globals: { theme: 'dark' } });
