import { InviteItem } from "../inviteItem/InviteItem";
import { usePopup } from "../../../../hooks/popup";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";

import group from "../../../../../assets/img/svg/Vector.svg";
import robot from "../../../../../assets/img/svg/robot.svg";
import coins from "../../../../../assets/img/webp/coin.webp";
import copy from "../../../../../assets/img/svg/copy.svg";

import styles from "./Invite.module.scss";
import { useEffect, useState } from "react";
import { getReferralSystemInfo } from "../../../../api/friends/get";
import { PolPickReferralsProgram } from "../../../../types/referrals/program";

export const Invite = () => {
  const [rewardInfo, setRewardInfo] =
    useState<PolPickReferralsProgram | null>();
  const { open } = usePopup([
    {
      type: "invite-friends",
      data: {
        title: "Earn with friends",
        descr:
          "The more friends you invite, the higher the instant payout for them",
        reward: {
          coins: "3,873",
          percentage: "%5-15",
        },
        rewardPremium: {
          coins: "3,873",
          percentage: "%5-15",
        },
        dayly: [
          {
            common: "3,873",
            premium: "3,873",
          },
          {
            common: "3,873",
            premium: "3,873",
          },
          {
            common: "3,873",
            premium: "3,873",
          },
          {
            common: "3,873",
            premium: "3,873",
          },
        ],
        link: "t.me/userinvitelink",
      },
    },
  ]);

  const onPopupOpen = () => {
    open("invite-friends");
  };

  useEffect(() => {
    getReferralSystemInfo().then((data) => setRewardInfo(data));
  }, []);

  return (
    <div className={styles.inviteContainer}>
      <div className={styles.inviteBlock}>
        <img src={group} alt="group" className={styles.group} />

        <InviteItem
          image={robot}
          title="Refer your friends"
          subTitle={`Earn up to ${rewardInfo?.rewardAmount} coins each`}
        />
        <InviteItem
          image={coins}
          title="Bonus points"
          subTitle={`Earn ${rewardInfo?.percentageOfIncome}% of your friend's in-game earnings, up to a maximum of 10,000 coins per friend.`}
        />
      </div>

      <div className={styles.buttonGroup}>
        <ButtonCommon
          onClick={onPopupOpen}
          buttonSize="md"
          buttonColor="primary"
        >
          <span>Invite friend</span>
        </ButtonCommon>

        <ButtonCommon buttonSize="md" buttonColor="accept">
          <img width={18} height={18} src={copy} alt="copy" />
        </ButtonCommon>
      </div>
    </div>
  );
};
