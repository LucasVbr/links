import { type User } from "@/features/user/User";
import { UserService } from "@features/user/UserService";
import type { PageServerLoad } from "./$types";
import { error } from "@sveltejs/kit";

export const load: PageServerLoad = async () => {
  const userService = UserService.getInstance();
  const user: User | null = await userService.getUserData();

  if (!user) {
    throw error(404, "User not found");
  }
  return { user };
};
