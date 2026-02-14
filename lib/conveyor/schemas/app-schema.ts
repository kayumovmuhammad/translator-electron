import { z } from 'zod'

const fetchOptionsSchema = z.object({
  method: z.string().optional(),
  headers: z.record(z.string(), z.string()).optional(),
  body: z.string().optional(),
})

export const appIpcSchema = {
  version: {
    args: z.tuple([]),
    return: z.string(),
  },
  fetch: {
    args: z.tuple([z.string(), fetchOptionsSchema.optional()]),
    return: z.any(),
  },
}
