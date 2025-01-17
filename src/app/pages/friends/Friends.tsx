import { Invite } from "./ui/invite/Invite";
import { List } from "./ui/list/List";
import { Title } from "./ui/title/Title";
import { useReferrals } from "../../hooks/referrals";

import styles from "./Friends.module.scss";

export const FriendsPage = () => {
  const {
    friendsPageResolve: [
      referralsInvitationLink,
      referralsTotal,
      referralsStepInfo,
      referralsProgramInfo,
    ],
    referrals,
    // updateReferrals,
    // index,
  } = useReferrals();

  return (
    <div className={styles.friendsPage}>
      <Title
        text="Invite friend and earn"
        coins={referralsStepInfo?.rewardAmount ?? 0}
        descr={`Receive up to ${referralsStepInfo?.percentageOfIncome}% from each invited user from  each of your referrals`}
      />

      <Invite
        rewardInfo={referralsStepInfo}
        link={referralsInvitationLink?.link ?? null}
        programInfo={referralsProgramInfo}
      />

      <List referrals={referrals} coins={referralsTotal?.totalEarned ?? 0} />
    </div>
  );
};
