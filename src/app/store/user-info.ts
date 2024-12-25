import { create } from "zustand";
import { PolPickUserInfo } from "../types/user/user-info";
import { getUserInfo } from "../api/users/info";

type State = {
  info: PolPickUserInfo | null;
};

type Action = {
  userInfo: () => Promise<void>;
};

export const useUserInfo = create<State & Action>((set) => ({
  info: null,
  userInfo: async () => {
    const info = await getUserInfo();

    set({ info });
  },
}));
