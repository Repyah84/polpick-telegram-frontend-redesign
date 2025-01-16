import { useEffect, useState } from "react";
import alien from "../../../assets/img/svg/robotNcoin.svg";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { OrionComponent } from "../../components/orion/Orion";
import styles from "./PopupFriends.module.scss";
import { Grid } from "./ui/grid/Grid";
import { Link } from "./ui/link/Link";
import { referralsInvitationLink } from "../../api/referrals/invitation/link";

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
  reward: Reward;
  rewardPremium: Reward;
  dayly: DaylyItem[];
}

interface Props {
  data: unknown;
}

export const PopupFriends = ({ data }: Props) => {
  const { title, descr } = data as PopupFriendsData;
  const [link, setLink] = useState("");

  useEffect(() => {
    referralsInvitationLink().then((data) => {
      setLink(data?.link ?? "");
    });
  }, []);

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
