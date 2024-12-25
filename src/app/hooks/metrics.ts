import { useEffect } from "react";
import { useUser } from "./user";
import { PolPickUser } from "../types/user/user";

import mixpanel, { Dict } from "mixpanel-browser";

interface UserMetricsData {
  readonly $name: string;
  readonly $id: number;
  readonly $first_name: string;
  readonly $last_name: string;
  readonly $is_premium: boolean;
  readonly $invite_code: string | undefined;
}

export interface ViewConfig {
  readonly header: string;
  readonly data: Dict;
}

export const useMetrics = (
  view: ViewConfig | null,
  userIdentify: boolean | undefined = false
) => {
  const { user } = useUser();

  useEffect(() => {
    eventWitUserData(user, (userData) => {
      if (userIdentify) {
        mixpanel.identify(userData.$id.toString());

        mixpanel.people.set({
          ...userData,
        });
      }

      if (view !== null) {
        mixpanel.track(view.header, {
          ...userData,
          ...view.data,
        });
      }
    });
  }, [user]);

  const trackEvent = (event: ViewConfig) => {
    eventWitUserData(user, (userData) => {
      mixpanel.track(event.header, {
        ...userData,
        ...event.data,
      });
    });
  };

  const eventWitUserData = (
    user: PolPickUser | null,
    action: (userData: UserMetricsData) => void
  ) => {
    if (user === null) {
      return;
    }

    const userData: UserMetricsData = {
      $name: user.username,
      $id: user.id,
      $first_name: user.firstName,
      $last_name: user.lastName,
      $is_premium: user.isPremium,
      $invite_code: user.inviteCode,
    };

    action(userData);
  };

  return { trackEvent };
};
