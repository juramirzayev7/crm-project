import { createCrud } from './serviceFactory'

/** /api/students — o'quvchilar. */
export const { getAll, getById, create, update, remove } = createCrud('/students')
