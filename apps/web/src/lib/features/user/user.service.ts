import { type User, UserValidator } from "#features/user";
import data from "./user.data.json";

/**
 * UserService is a singleton class responsible for managing user data.
 * It provides methods to read user data from a JSON file.
 */
export class UserService {
  private static instance: UserService;

  private constructor() {}

  /**
   * Returns the singleton instance of the UserService.
   * If the instance does not exist, it creates a new one.
   *
   * @returns The singleton instance of UserService.
   */
  public static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }
    return UserService.instance;
  }

  /**
   * Reads and validates the user data.
   *
   * @returns The user data, or null if validation fails.
   */
  public async getUserData(): Promise<User | null> {
    const result = UserValidator.safeParse(data);
    if (!result.success) {
      console.error("Validation error:", result.error);
      return null;
    }
    return result.data;
  }
}
