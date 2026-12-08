export const MEMBERS_PATH = '/members';

export const memberPaths = {
  list: MEMBERS_PATH,
  create: `${MEMBERS_PATH}/new`,
  details: (id: string) => `${MEMBERS_PATH}/${encodeURIComponent(id)}`,
  edit: (id: string) => `${MEMBERS_PATH}/${encodeURIComponent(id)}/edit`,
};
