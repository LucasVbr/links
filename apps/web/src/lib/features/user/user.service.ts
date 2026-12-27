import { type User, UserValidator } from "#features/user";
import mock from "./user.data.json";

/**
 * UserService is a singleton class responsible for managing user data.
 * It provides methods to fetch user data, which in this case is simulated with a mock JSON file.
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
   * Simulates fetching user data from an API.
   * In a real application, this would involve making an HTTP request to a backend service.
   *
   * @returns A promise that resolves to the user data or null if validation fails.
   */
  public async getUserData(): Promise<User | null> {
    return new Promise((resolve) => {
      setTimeout(() => {
        try {
          const user: User = UserValidator.parse(mock);
          resolve(user);
        } catch (error) {
          console.error("Validation error:", error);
          resolve(null);
        }
      }, 1000);
    });
  }
}
