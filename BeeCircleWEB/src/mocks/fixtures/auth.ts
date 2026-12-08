import type { Role } from '../../shared/permissions';

/** Demo associations and accounts (fictional data). */
export const ASSOCIATIONS = {
  nektar: { id: 'assoc-nektar', name: 'Koło Pszczelarzy „Nektar”' },
  lipowy: { id: 'assoc-lipowy', name: 'Koło Pszczelarzy „Lipowy Miód”' },
} as const;

export interface DemoUserFixture {
  id: string;
  name: string;
  description: string;
  memberships: { associationId: string; roles: Role[] }[];
}

export const DEMO_USERS: DemoUserFixture[] = [
  {
    id: 'user-member',
    name: 'Anna Nowak',
    description: 'Członkini koła „Nektar”',
    memberships: [{ associationId: ASSOCIATIONS.nektar.id, roles: ['member'] }],
  },
  {
    id: 'user-board',
    name: 'Jan Kowalski',
    description: 'Prezes i sekretarz w „Nektarze”, członek „Lipowego Miodu”',
    memberships: [
      { associationId: ASSOCIATIONS.nektar.id, roles: ['member', 'president', 'secretary'] },
      { associationId: ASSOCIATIONS.lipowy.id, roles: ['member'] },
    ],
  },
  {
    id: 'user-treasurer',
    name: 'Maria Wiśniewska',
    description: 'Skarbniczka w „Nektarze”, sekretarz w „Lipowym Miodzie”',
    memberships: [
      { associationId: ASSOCIATIONS.nektar.id, roles: ['member', 'treasurer'] },
      { associationId: ASSOCIATIONS.lipowy.id, roles: ['member', 'secretary'] },
    ],
  },
  {
    id: 'user-admin',
    name: 'Piotr Zieliński',
    description: 'Administrator techniczny koła „Nektar”',
    memberships: [{ associationId: ASSOCIATIONS.nektar.id, roles: ['member', 'technicalAdmin'] }],
  },
];
