import { z } from 'zod';

export const listQuerySchema = z.object({
  q: z.string().trim().max(100).optional(),
  sort: z.enum(['newest', 'name', 'team', 'year']).default('newest'),
  order: z.enum(['asc', 'desc']).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(15),
});