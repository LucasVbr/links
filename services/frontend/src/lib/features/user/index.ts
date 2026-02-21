import Card from "./user-card.svelte";
import Avatar from "./user-avatar.svelte";
import { type User, UserValidator } from "./User";
import { UserService } from "./user.service";

export {
  Card,
  Avatar,
  type User,
  UserValidator,
  UserService,
  //
  Card as UserCard,
  Avatar as UserAvatar,
};
