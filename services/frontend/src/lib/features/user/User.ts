import { z } from "zod";

const UserValidator = z.object({
  username: z.string(),
  avatar: z.object({
    src: z.url(),
    fallback: z.string().length(2).uppercase(),
  }),
  links: z.array(
    z.object({
      title: z.string(),
      icon: z.string().optional(),
      url: z.string(),
    }),
  ),
});

export type User = z.infer<typeof UserValidator>;
export { UserValidator };
