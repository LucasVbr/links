import { z } from "zod";

const LinkValidator = z.object({
  title: z.string(),
  icon: z.string().optional(),
  url: z.string(),
});

export type Link = z.infer<typeof LinkValidator>;
export { LinkValidator };
