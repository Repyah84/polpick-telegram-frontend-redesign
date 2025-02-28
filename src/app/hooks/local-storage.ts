import { PolpickStorageKey } from "../types/storage-key";

export const useLocalStorage = () => {
  if (!window.localStorage) {
    throw new Error("Local storage is not available");
  }

  const setToStorage = <T>(key: PolpickStorageKey, value: T) => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.log(error);
    }
  };

  const getSDataFromStorage = <T>(key: PolpickStorageKey): T | null => {
    try {
      const data = window.localStorage.getItem(key);

      if (typeof data === "string") {
        return JSON.parse(data);
      }

      return null;
    } catch (error) {
      console.log(error);

      return null;
    }
  };

  const removeDataFromStorage = (key: PolpickStorageKey) => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      console.log(error);
    }
  };

  return { setToStorage, getSDataFromStorage, removeDataFromStorage };
};
