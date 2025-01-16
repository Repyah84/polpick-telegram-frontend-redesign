import { Invite } from "./ui/invite/Invite";
import { List } from "./ui/list/List";
import { Title } from "./ui/title/Title";
import styles from "./Friends.module.scss";
import { useEffect, useState } from "react";
import { referralsStepInfo } from "../../api/referrals/step/info";
import { PolPikReferralsStepInfo } from "../../types/referrals/step";
import { getReferrals } from "../../api/referrals/referrals";
import { PolPickReferral } from "../../types/referrals/referral";
import { referralsTotal } from "../../api/referrals/total/info";

export const FriendsPage = () => {
  const [rewardInfo, setRewardInfo] = useState<PolPikReferralsStepInfo | null>(
    null
  );
  const [referrals, setReferrals] = useState<PolPickReferral[] | null>([]);
  const [totlal, setTotal] = useState<number | null>(null);
  const [coins, setCoins] = useState<number | null>(null);
  useEffect(() => {
    referralsStepInfo().then((data) => setRewardInfo(data));
    getReferrals({ skip: 0, take: 5 }).then((data) => {
      setReferrals(data?.items ?? []);
      setTotal(() => data?.total ?? 0);
    });
    referralsTotal().then((data) => {
      setCoins(data?.totalEarned ?? 0);
    });
  }, []);

  return (
    <div className={styles.friendsPage}>
      <Title
        text="Invite friend and earn"
        coins={rewardInfo?.rewardAmount ?? 0}
        descr={`Receive up to ${rewardInfo?.percentageOfIncome}% from each invited user from  each of your referrals`}
      />

      <Invite rewardInfo={rewardInfo} />

      <List list={referrals} total={totlal} coins={coins} />
    </div>
  );
};
