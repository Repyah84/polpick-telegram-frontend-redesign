import { Invite } from "./ui/invite/Invite";
import { List } from "./ui/list/List";
import { Title } from "./ui/title/Title";
import styles from "./Friends.module.scss";

export const Friends = () => {
  return (
    <div>
      <Title
        text="Invite friend and earn"
        coins={5000}
        descr="Receive up to 20% from each invited user from  each of your referrals"
      />
      <Invite />
      <List />
    </div>
  );
};

export const FriendsPage = () => {
  return (
    <div className={styles.layout}>
      <Friends />
    </div>
  );
};
