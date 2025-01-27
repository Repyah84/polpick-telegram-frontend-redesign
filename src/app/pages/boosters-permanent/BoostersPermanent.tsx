import styles from "./BoostersPermanent.module.scss";
import { CardPermanent } from "./ui/cardPermanent/CardPermanent";
export const BoostersPermanentPage = () => {
  return (
    <div className={styles.permanentContainer}>
      <CardPermanent
        title="dwadawd"
        descr="uuihhefui fesiufhesuifhs feshfhesuifhes feuisfhsi"
      />
      <CardPermanent
        title="dwadawd"
        descr="uuihhefui fesiufhesuifhs feshfhesuifhes feuisfhsi"
      />
      <CardPermanent
        title="dwadawd"
        descr="esiuuihhefui fesiufhesuifhs feshfhesuifhes feuisfhsi"
      />
    </div>
  );
};
