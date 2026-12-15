import { createCrud } from './serviceFactory'

/** /api/courses — kurslar. */
export const { getAll, getById, create, update, remove } = createCrud('/courses')
