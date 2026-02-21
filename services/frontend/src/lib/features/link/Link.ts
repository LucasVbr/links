import { z } from "zod";

const Validator = z.object({
  title: z.string(),
  icon: z.string().optional(),
  url: z.string(),
});

export type Type = z.infer<typeof Validator>;
export { Validator };
