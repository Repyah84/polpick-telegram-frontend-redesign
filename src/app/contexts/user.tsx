import {
  createContext,
  Dispatch,
  memo,
  ReactNode,
  SetStateAction,
  useEffect,
  useState,
} from "react";
import { PolPickUserInfo } from "../types/user/user-info";
import { getUserInfo } from "../api/users/info";

export interface ContextUser {
  userData: PolPickUserInfo | null;
  setUserData: Dispatch<SetStateAction<PolPickUserInfo | null>>;
}

export const UserStateContext = createContext<ContextUser | null>(null);

export const UserContext = memo(({ children }: { children: ReactNode }) => {
  const [userData, setUserData] = useState<PolPickUserInfo | null>(null);

  useEffect(() => {
    void getUserInfo().then((response) => {
      if (response === null) {
        return;
      }

      setUserData(response);
    });
  }, []);

  return (
    <UserStateContext.Provider
      value={{
        userData,
        setUserData,
      }}
    >
      {children}
    </UserStateContext.Provider>
  );
});
