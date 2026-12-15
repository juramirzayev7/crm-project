import { createCrud } from './serviceFactory'

/** /api/groups — guruhlar. */
export const { getAll, getById, create, update, remove } = createCrud('/groups')
