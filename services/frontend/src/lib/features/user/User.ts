import { z } from "zod";
import { LinkValidator } from "@features/link";

const UserValidator = z.object({
  username: z.string(),
  avatar: z.object({
    src: z.url(),
    fallback: z.string().length(2).uppercase(),
  }),
  links: z.array(LinkValidator),
});

export type User = z.infer<typeof UserValidator>;
export { UserValidator };
