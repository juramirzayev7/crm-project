import { createCrud } from './serviceFactory'

/** /api/payments — to'lovlar va qarzdorlar. */
export const { getAll, getById, create, update, remove } = createCrud('/payments')
