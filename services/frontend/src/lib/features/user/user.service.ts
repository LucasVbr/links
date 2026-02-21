import { type User, UserValidator } from "@features/user";
import mock from "./user.data.json";

/**
 * Service is a singleton class responsible for managing user data.
 * It provides methods to fetch user data, which in this case is simulated with a mock JSON file.
 */
export class Service {
  private static instance: Service;

  private constructor() {}

  /**
   * Returns the singleton instance of the Service.
   * If the instance does not exist, it creates a new one.
   *
   * @returns The singleton instance of Service.
   */
  public static getInstance(): Service {
    if (!Service.instance) {
      Service.instance = new Service();
    }
    return Service.instance;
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
