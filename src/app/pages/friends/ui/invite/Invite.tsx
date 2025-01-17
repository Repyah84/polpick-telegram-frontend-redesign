import { InviteItem } from "../inviteItem/InviteItem";
import { usePopup } from "../../../../hooks/popup";
import { ButtonCommon } from "../../../../components/button-common/ButtonCommon";
import { PolPikReferralsStepInfo } from "../../../../types/referrals/step";
import { PolPickReferralsPrograms } from "../../../../types/referrals/programs";
import { useClipboard } from "../../../../hooks/clipboard";
import { PopupFriendsData } from "../../../../widgets/popup-friends/PopupFriends";

import group from "../../../../../assets/img/svg/Vector.svg";
import robot from "../../../../../assets/img/svg/robot.svg";
import coins from "../../../../../assets/img/webp/coin.webp";
import copy from "../../../../../assets/img/svg/copy.svg";

import styles from "./Invite.module.scss";

interface InviteProps {
  readonly rewardInfo: PolPikReferralsStepInfo | null;
  readonly link: string | null;
  readonly programInfo: PolPickReferralsPrograms | null;
}

export const Invite = ({ rewardInfo, link, programInfo }: InviteProps) => {
  const { onClipboard } = useClipboard();

  const { openPopup } = usePopup();

  const onPopupOpen = () => {
    if (rewardInfo === null || programInfo === null) {
      return;
    }

    openPopup({
      type: "invite-friends",
      data: {
        title: "Earn with friends",
        link: link,
        programInfo,
        rewardInfo,
        descr:
          "The more friends you invite, the higher the instant payout for them",
      } satisfies PopupFriendsData,
    });
  };

  const onButtonCopyClick = () => {
    if (link === null) {
      return;
    }

    onClipboard(link);
  };

  return (
    <div className={styles.inviteContainer}>
      <div className={styles.inviteBlock}>
        <img src={group} alt="group" className={styles.group} />

        <InviteItem
          image={robot}
          title="Refer your friends"
          subTitle={`Earn up to ${
            rewardInfo?.premiumRewardAmount ?? 0
          } coins each`}
        />

        <InviteItem
          image={coins}
          title="Bonus points"
          subTitle={`Earn ${
            rewardInfo?.premiumPercentageOfIncome ?? 0
          }% of your friend's in-game earnings, up to a maximum of ${
            rewardInfo?.premiumRewardAmount ?? 0
          } coins per friend.`}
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

        <ButtonCommon
          buttonSize="md"
          buttonColor="accept"
          onClick={onButtonCopyClick}
        >
          <img width={18} height={18} src={copy} alt="copy" />
        </ButtonCommon>
      </div>
    </div>
  );
};
