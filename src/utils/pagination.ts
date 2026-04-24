import type { QueryWithHelpers } from 'mongoose'

export async function paginate(
  query: QueryWithHelpers<unknown, unknown, unknown, unknown>,
  params: { page?: number | string; limit?: number | string } = {}
) {
  const page = Math.max(1, Number(params.page ?? 1))
  const limit = Math.min(100, Math.max(1, Number(params.limit ?? 20)))
  const skip = (page - 1) * limit
  const [items, total] = await Promise.all([
    query.clone().skip(skip).limit(limit),
    query.model.countDocuments(query.getQuery()),
  ])
  return { items, total, page, pages: Math.ceil(total / limit) }
}
