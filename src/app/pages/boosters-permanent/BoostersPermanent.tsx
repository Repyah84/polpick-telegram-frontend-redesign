import styles from "./BoostersPermanent.module.scss";
import { CardPermanent } from "./ui/cardPermanent/CardPermanent";
export const BoostersPermanentPage = () => {
  return (
    <div className={styles.permanentContainer}>
      <CardPermanent
        isActive={false}
        title="dwadawd"
        descr="uuihhefui fesiufhesuifhs feshfhesuifhes feuisfhsi"
      />
      <CardPermanent
        isActive
        title="dwadawd"
        descr="uuihhefui fesiufhesuifhs feshfhesuifhes feuisfhsi"
      />
      <CardPermanent
        isActive
        title="dwadawd"
        descr="esiuuihhefui fesiufhesuifhs feshfhesuifhes feuisfhsi"
      />
    </div>
  );
};
