import { useNavigate, useParams } from "react-router-dom";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { PolPickPages } from "../../types/pages.enum";
import { useState } from "react";

import chest from "../../../assets/img/svg/open-chest/reguler_chest_open.svg";
import coin from "../../../assets/img/svg/coin_rare.svg";
import batery from "../../../assets/img/webp/battery.webp";

import style from "./ChestOpen.module.scss";

export const ChestOpen = () => {
  const { name } = useParams();

  const [chestName] = useState(name);

  const navigation = useNavigate();

  const onCollectClick = () => {
    navigation(PolPickPages.CHESTS);
  };

  return (
    <div className={style.chestOpenLayout}>
      <h2 className={style.title}>
        You opened an <br /> {chestName}
      </h2>

      <div className={style.chestContainer}>
        <img src={chest} alt="chest" className={style.chest} />
      </div>

      <div className={style.rewardContainer}>
        <h3 className={style.subTitle}>your reward is</h3>

        <div className={style.rewardList}>
          <div className={style.reward}>
            <img width={44} height={44} src={batery} alt="coin" />

            <span className={style.rewardTitle}>3</span>
          </div>

          <div className={style.reward}>
            <img src={coin} alt="coin" />

            <span className={style.rewardTitle}>0.50</span>
          </div>
        </div>
      </div>

      <div className={style.action}>
        <ButtonBigComponent
          onClick={onCollectClick}
          buttonColor="primary"
          buttonContent="collect"
        />
      </div>
    </div>
  );
};
