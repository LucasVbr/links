import { type User, UserService } from "#features/user";
import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";

/** The page is the same for everyone: it is rendered once, at build time. */
export const prerender = true;

export const load: PageServerLoad = async () => {
  const userService = UserService.getInstance();
  const user: User | null = await userService.getUserData();

  if (!user) {
    throw error(404, "User not found");
  }
  return { user };
};
