import type { MemberDto, MemberStatus } from '../../features/members/api/dto';
import { ASSOCIATIONS } from './auth';

type Row = [
  firstName: string,
  lastName: string,
  status: MemberStatus,
  joinedOn: string,
  hasAccount: boolean,
  phone?: string,
];

function toMembers(prefix: string, numberPrefix: string, rows: Row[]): MemberDto[] {
  return rows.map(([firstName, lastName, status, joinedOn, hasAccount, phone], index) => ({
    id: `${prefix}-${index + 1}`,
    firstName,
    lastName,
    membershipNumber: `${numberPrefix}-${String(index + 1).padStart(3, '0')}`,
    status,
    joinedOn,
    isHonorary: index % 9 === 4,
    hasAccount,
    email: hasAccount
      ? `${firstName}.${lastName}@example.com`
          .toLowerCase()
          .normalize('NFD')
          .replace(/[̀-ͯ]/g, '')
          .replace(/ł/g, 'l')
      : null,
    phone: phone ?? null,
    address: index % 3 === 0 ? 'ul. Lipowa 12, 00-001 Miodowo' : null,
    beeColonyCount: index % 4 === 0 ? null : (index % 7) + 2,
    notes: null,
    leftOn: status === 'archived' ? '2025-12-31' : null,
    version: 1,
  }));
}

/** Fictional register of „Nektar” (25 people, several without an app account). */
const nektar: Row[] = [
  ['Anna', 'Nowak', 'active', '2019-03-01', true, '+48 600 100 200'],
  ['Jan', 'Kowalski', 'active', '2008-05-12', true, '+48 601 222 333'],
  ['Maria', 'Wiśniewska', 'active', '2015-09-20', true],
  ['Piotr', 'Zieliński', 'active', '2021-02-14', true],
  ['Stanisław', 'Wójcik', 'active', '1987-04-03', false, '+48 55 123 45 67'],
  ['Halina', 'Kamińska', 'active', '1992-06-18', false],
  ['Tadeusz', 'Lewandowski', 'active', '1979-08-25', false, '+48 55 765 43 21'],
  ['Krystyna', 'Dąbrowska', 'active', '2001-10-10', true],
  ['Józef', 'Szymański', 'suspended', '1995-03-30', false],
  ['Barbara', 'Woźniak', 'active', '2010-01-15', true],
  ['Zbigniew', 'Kozłowski', 'active', '1999-11-11', false],
  ['Teresa', 'Jankowska', 'pending', '2026-10-01', true],
  ['Władysław', 'Mazur', 'archived', '1975-04-20', false],
  ['Elżbieta', 'Kwiatkowska', 'active', '2012-07-07', true],
  ['Henryk', 'Krawczyk', 'active', '1985-05-05', false, '+48 600 300 400'],
  ['Danuta', 'Piotrowska', 'active', '2004-09-01', false],
  ['Marek', 'Grabowski', 'pending', '2026-11-12', true],
  ['Irena', 'Pawłowska', 'active', '1998-02-28', false],
  ['Kazimierz', 'Michalski', 'archived', '1981-03-17', false],
  ['Grażyna', 'Król', 'active', '2016-04-22', true],
  ['Ryszard', 'Wieczorek', 'suspended', '2003-12-01', true],
  ['Jadwiga', 'Jabłońska', 'active', '1990-08-08', false],
  ['Andrzej', 'Wróbel', 'active', '2018-06-30', true],
  ['Zofia', 'Nowakowska', 'active', '1983-10-21', false],
  ['Tomasz', 'Majewski', 'pending', '2026-12-01', true],
];

/** Fictional register of „Lipowy Miód” (10 people). */
const lipowy: Row[] = [
  ['Jan', 'Kowalski', 'active', '2012-04-01', true],
  ['Maria', 'Wiśniewska', 'active', '2020-03-15', true],
  ['Leszek', 'Olszewski', 'active', '1988-05-09', false, '+48 89 111 22 33'],
  ['Wanda', 'Stępień', 'active', '1994-07-19', false],
  ['Edward', 'Malinowski', 'suspended', '2000-01-10', false],
  ['Helena', 'Jaworska', 'active', '2009-09-09', true],
  ['Roman', 'Adamczyk', 'pending', '2026-11-20', true],
  ['Genowefa', 'Dudek', 'archived', '1972-03-03', false],
  ['Czesław', 'Nowicki', 'active', '1996-06-06', false],
  ['Lucyna', 'Pawlak', 'active', '2011-11-01', true],
];

export const MEMBER_FIXTURES: Record<string, MemberDto[]> = {
  [ASSOCIATIONS.nektar.id]: toMembers('m-nektar', 'N', nektar),
  [ASSOCIATIONS.lipowy.id]: toMembers('m-lipowy', 'L', lipowy),
};
