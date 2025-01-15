import { InviteItem } from "../inviteItem/InviteItem";
import { Button, CopyButton } from "../button/Button";
import { PopupType } from "../../../../contexts/popup";
import { usePopup } from "../../../../hooks/popup";

import group from "../../../../../assets/img/svg/Vector.svg";
import robot from "../../../../../assets/img/svg/robot.svg";
import coins from "../../../../../assets/img/webp/coin.webp";

import styles from "./Invite.module.scss";

export const Invite = () => {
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

  const onPopupOpen = (value: PopupType) => {
    open(value);
  };

  return (
    <div className={styles.inviteContainer}>
      <div className={styles.inviteBlock}>
        <img src={group} alt="" className={styles.group} />

        <InviteItem
          image={robot}
          title="Refer your friends"
          subTitle="Earn up to 5000 coins each"
        />
        <InviteItem
          image={coins}
          title="Bonus points"
          subTitle="Earn 20% of your friend's in-game earnings, up to a maximum of 10,000 coins per friend."
        />
      </div>

      <div className={styles.buttonGroup}>
        <Button
          text="Invite friend"
          handleClick={() => {
            onPopupOpen("invite-friends");
          }}
        />
        <CopyButton />
      </div>
    </div>
  );
};
