import type { DashboardEventDto, DashboardMessageDto } from '../../features/dashboard/api/dto';
import { ASSOCIATIONS } from './auth';

/** Annual membership fee in grosz (150,00 zł), due by the end of March. */
export const ANNUAL_FEE_GROSZ = 15000;
export const feeDueOn = (year: number) => `${year}-03-31`;

/** Members (ids from the members fixtures) who have not paid this year's fee. */
export const UNPAID_MEMBER_IDS: Record<string, readonly string[]> = {
  [ASSOCIATIONS.nektar.id]: ['m-nektar-1', 'm-nektar-6', 'm-nektar-11', 'm-nektar-16'],
  [ASSOCIATIONS.lipowy.id]: ['m-lipowy-4'],
};

export const PROTOCOLS_AWAITING_APPROVAL: Record<string, number> = {
  [ASSOCIATIONS.nektar.id]: 2,
  [ASSOCIATIONS.lipowy.id]: 0,
};

/** ISO date-time `days` from `now` at `hour`:00 local time (keeps demo data current). */
function at(now: Date, days: number, hour: number) {
  const date = new Date(now);
  date.setDate(date.getDate() + days);
  date.setHours(hour, 0, 0, 0);
  return date.toISOString();
}

export function dashboardEvents(aid: string, now: Date): DashboardEventDto[] {
  const events: Record<string, DashboardEventDto[]> = {
    [ASSOCIATIONS.nektar.id]: [
      { id: 'e-1', title: 'Zebranie zarządu', startsAt: at(now, 5, 17), location: 'Świetlica' },
      {
        id: 'e-2',
        title: 'Szkolenie: choroby pszczół',
        startsAt: at(now, 12, 10),
        location: 'Pasieka edukacyjna',
      },
      {
        id: 'e-3',
        title: 'Warsztaty: wiosenne przeglądy',
        startsAt: at(now, 30, 10),
        location: 'Pasieka pokazowa',
      },
    ],
    [ASSOCIATIONS.lipowy.id]: [
      { id: 'e-4', title: 'Walne zebranie', startsAt: at(now, 9, 18), location: 'Remiza OSP' },
    ],
  };
  return events[aid] ?? [];
}

export function dashboardMessages(aid: string, now: Date): DashboardMessageDto[] {
  const messages: Record<string, DashboardMessageDto[]> = {
    [ASSOCIATIONS.nektar.id]: [
      {
        id: 'msg-1',
        sender: 'Zarząd koła',
        subject: 'Plan zebrania',
        preview: 'Szanowni Członkowie, przekazujemy porządek najbliższego zebrania.',
        sentAt: at(now, 0, 8),
        unread: true,
      },
      {
        id: 'msg-2',
        sender: 'Skarbnik',
        subject: 'Składki członkowskie',
        preview: 'Przypominam o uregulowaniu składki za bieżący rok.',
        sentAt: at(now, -1, 12),
        unread: false,
      },
      {
        id: 'msg-3',
        sender: 'Prezes',
        subject: 'Podsumowanie sezonu',
        preview: 'Dziękuję za wspólną pracę w minionym sezonie.',
        sentAt: at(now, -7, 9),
        unread: false,
      },
    ],
    [ASSOCIATIONS.lipowy.id]: [
      {
        id: 'msg-4',
        sender: 'Zarząd koła',
        subject: 'Walne zebranie',
        preview: 'Zapraszamy wszystkich członków na walne zebranie.',
        sentAt: at(now, -2, 10),
        unread: true,
      },
    ],
  };
  return messages[aid] ?? [];
}
