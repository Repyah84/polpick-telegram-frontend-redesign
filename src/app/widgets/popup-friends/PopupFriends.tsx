import alien from "../../../assets/img/svg/robotNcoin.svg";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { OrionComponent } from "../../components/orion/Orion";
import styles from "./PopupFriends.module.scss";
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
        <OrionComponent
          orionType="lg"
          orionColor="blue"
          className={styles.star}
        />
        <div className={styles.header}>
          <h2>Earn with friends</h2>
          <p>
            The more friends you invite, the higher the instant payout for them
          </p>
        </div>
      </div>
      <Grid />
      <Link text="t.me/userinvitelink" url="t.me/userinvitelink" />
      <div className={styles.button}>
        <ButtonBigComponent buttonColor="primary" buttonContent={"send"} />
      </div>
    </div>
  );
};
