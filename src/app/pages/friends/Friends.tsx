import { Invite } from "./ui/invite/Invite";
import { List } from "./ui/list/List";
import { Title } from "./ui/title/Title";

import styles from "./Friends.module.scss";
import { useEffect, useState } from "react";
import { getReferralSystemInfo } from "../../api/friends/get";
import { PolPickReferralsProgram } from "../../types/referrals/program";

export const FriendsPage = () => {
  const [rewardInfo, setRewardInfo] =
    useState<PolPickReferralsProgram | null>();
  useEffect(() => {
    getReferralSystemInfo().then((data) => setRewardInfo(data));
  }, []);

  return (
    <div className={styles.friendsPage}>
      <Title
        text="Invite friend and earn"
        coins={rewardInfo?.rewardAmount ?? 0}
        descr={`Receive up to ${rewardInfo?.percentageOfIncome}% from each invited user from  each of your referrals`}
      />

      <Invite />

      <List />
    </div>
  );
};
