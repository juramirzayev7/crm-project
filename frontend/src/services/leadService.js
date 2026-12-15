import { createCrud } from './serviceFactory'

/** /api/leads — mijoz murojaatlari. */
export const { getAll, getById, create, update, remove } = createCrud('/leads')
