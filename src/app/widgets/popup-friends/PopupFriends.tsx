import alien from "../../../assets/img/svg/robotNcoin.svg";
import star from "../../../assets/img/svg/star.svg";
import styles from "./PopupFriends.module.scss";
import { Button } from "./ui/button/Button";
import { Grid } from "./ui/grid/Grid";
import { Link } from "./ui/link/Link";

export interface PopupFriendsData {
  data: unknown;
}

interface Props {
  data: unknown;
}

export const PopupFriends = ({ data }: Props) => {
  console.log(data);

  return (
    <div className={styles.container}>
      <div className={styles.imageContainer}>
        <img src={alien} alt="alien" className={styles.alien} />
        <img src={star} alt="star" className={styles.star} />
        <div className={styles.header}>
          <h2>Earn with friends</h2>
          <p>
            The more friends you invite, the higher the instant payout for them
          </p>
        </div>
      </div>
      <Grid />
      <Link text="t.me/userinvitelink" url="t.me/userinvitelink" />
      <Button />
    </div>
  );
};
