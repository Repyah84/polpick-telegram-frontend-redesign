import { create } from "zustand";
import { PolPickUser } from "../types/user/user";
import { userCreate } from "../api/users/create";

type State = {
  user: PolPickUser | null;
};

type Actions = {
  getUser: (user: PolPickUser) => Promise<void>;
};

export const useCerateUser = create<State & Actions>((set) => ({
  user: null,
  loading: false,
  getUser: async (user) => {
    const userResponse = await userCreate(user);

    set({ user: userResponse });
  },
}));
