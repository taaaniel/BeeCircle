export const MEMBERS_PATH = '/czlonkowie';

export const memberPaths = {
  list: MEMBERS_PATH,
  create: `${MEMBERS_PATH}/nowy`,
  details: (id: string) => `${MEMBERS_PATH}/${encodeURIComponent(id)}`,
  edit: (id: string) => `${MEMBERS_PATH}/${encodeURIComponent(id)}/edycja`,
};
