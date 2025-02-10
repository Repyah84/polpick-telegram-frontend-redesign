import { useContext } from "react";
import { UserStateContext } from "../contexts/user";
import { PolPickUserInfo } from "../types/user/user-info";
import { getUserInfo } from "../api/users/info";

export const useUserInfo = () => {
  const context = useContext(UserStateContext);

  if (context === null) {
    throw new Error("User context is not provide");
  }

  const { userData, setUserData } = context;

  const updateUserData = (value: Partial<PolPickUserInfo>) => {
    setUserData((state) => {
      const mutate = state ?? ({} as PolPickUserInfo);

      return { ...mutate, ...value };
    });
  };

  const userStateRevalidate = () => {
    void getUserInfo().then((response) => {
      if (response === null) {
        return;
      }

      updateUserData(response);
    });
  };

  return { userData, updateUserData, userStateRevalidate };
};
