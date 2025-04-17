import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { OrionComponent } from "../../components/orion/Orion";
import { useTelegramSdk } from "../../hooks/telegramSdk";
import { PolPickReferralsPrograms } from "../../types/referrals/programs";
import { PolPikReferralsStepInfo } from "../../types/referrals/step";
import { Grid } from "./ui/grid/Grid";
import { Link } from "./ui/link/Link";

import alien from "../../../assets/img/webp/robot-and-coin.webp";
import bgImage from "../../../assets/img/webp/wallet-bg-image.webp";

import styles from "./PopupFriends.module.scss";

export interface PopupFriendsData {
  title: string;
  link: string | null;
  rewardInfo: PolPikReferralsStepInfo;
  programInfo: PolPickReferralsPrograms;
}

interface Props {
  data: unknown;
}

export const PopupFriends = ({ data }: Props) => {
  const { title, link, programInfo, rewardInfo } = data as PopupFriendsData;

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
    <div className={styles.popupFriends}>
      <div className={styles.imageContainer}>
        <img src={alien} alt="alien" className={styles.alien} />

        <OrionComponent
          orionType="lg"
          orionColor="blue"
          className={styles.star}
        />

        <img src={bgImage} className={styles.bgImage} />
      </div>

      <h2 className={styles.title}>{title}</h2>

      <p className={styles.description}>
        Each new invite increases their launch reward!
      </p>

      <p className={styles.subDescription}>
        The more astronauts you bring, the richer their rewards.
      </p>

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
