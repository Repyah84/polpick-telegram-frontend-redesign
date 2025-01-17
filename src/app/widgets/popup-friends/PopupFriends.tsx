import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { OrionComponent } from "../../components/orion/Orion";
import { useTelegramSdk } from "../../hooks/telegramSdk";
import { PolPickReferralsPrograms } from "../../types/referrals/programs";
import { PolPikReferralsStepInfo } from "../../types/referrals/step";
import { Grid } from "./ui/grid/Grid";
import { Link } from "./ui/link/Link";

import alien from "../../../assets/img/svg/robotNcoin.svg";

import styles from "./PopupFriends.module.scss";

export interface Reward {
  coins: string;
  percentage: string;
}

export interface DaylyItem {
  common: string;
  premium: string;
}

export interface PopupFriendsData {
  title: string;
  descr: string;
  link: string | null;
  rewardInfo: PolPikReferralsStepInfo;
  programInfo: PolPickReferralsPrograms;
  // reward: Reward;
  // rewardPremium: Reward;
  // dayly: DaylyItem[];
}

interface Props {
  data: unknown;
}

export const PopupFriends = ({ data }: Props) => {
  const { title, descr, link, programInfo, rewardInfo } =
    data as PopupFriendsData;

  const { openTelegramLink } = useTelegramSdk();

  const onSendClick = () => {
    const message = encodeURIComponent(
      "🚀 Join the LuckyRocket Adventure! 🚀\n\n" +
        "I`ve been playing this epic space-themed game where you can predict Bitcoin`s price, spin for awesome rewards, and climb the leaderboard to win chests and $ROCKET tokens! 🌌💰\n\n" +
        "You`ve got to check it out and join me on this cosmic journey! Plus, you can earn big rewards just for playing and completing fun challenges.\n\n" +
        "Ready to blast off and win together? 🌠\n\n" +
        "👉 Click here to join and start earning!"
    );

    const telegramShareLink = `https://t.me/share/url?text=${message}&url=${link}`;

    openTelegramLink(telegramShareLink);
  };

  return (
    <div className={styles.container}>
      <div className={styles.imageContainer}>
        <img src={alien} alt="alien" className={styles.alien} />
        <OrionComponent
          orionType="lg"
          orionColor="blue"
          className={styles.star}
        />

        <div className={styles.header}>
          <h2>{title}</h2>

          <p>{descr}</p>
        </div>
      </div>

      <Grid rewardInfo={rewardInfo} programInfo={programInfo} />

      <Link text={link} url={link} />

      <div className={styles.button}>
        <ButtonBigComponent
          buttonColor="primary"
          buttonContent={"send"}
          onClick={onSendClick}
        />
      </div>
    </div>
  );
};
