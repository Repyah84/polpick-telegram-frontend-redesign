import alien from "../../../assets/img/svg/robotNcoin.svg";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { OrionComponent } from "../../components/orion/Orion";
import { PolPickReferralsPrograms } from "../../types/referrals/programs";
import { PolPikReferralsStepInfo } from "../../types/referrals/step";
import styles from "./PopupFriends.module.scss";
import { Grid } from "./ui/grid/Grid";
import { Link } from "./ui/link/Link";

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
  link: string;
  rewardInfo: PolPikReferralsStepInfo;
  reward: Reward;
  rewardPremium: Reward;
  dayly: DaylyItem[];
  programInfo: PolPickReferralsPrograms;
}

interface Props {
  data: unknown;
}

export const PopupFriends = ({ data }: Props) => {
  const { title, descr, link } = data as PopupFriendsData;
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
      <Grid data={data as PopupFriendsData} />
      <Link text={link} url={link} />
      <div className={styles.button}>
        <ButtonBigComponent buttonColor="primary" buttonContent={"send"} />
      </div>
    </div>
  );
};
