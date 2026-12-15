import { createCrud } from './serviceFactory'

/** /api/attendances — davomat. */
export const { getAll, getById, create, update, remove } = createCrud('/attendances')
