import { createCrud } from './serviceFactory'

/** /api/teachers — o'qituvchilar. */
export const { getAll, getById, create, update, remove } = createCrud('/teachers')
