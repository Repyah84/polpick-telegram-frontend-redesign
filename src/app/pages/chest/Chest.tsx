import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { ChestContains } from "../../widgets/chest-contains/ChestContains";
import { HorizontalRoulette } from "../../widgets/horizontal-roulette/HorizontalRoulette";
import { useRoulette } from "../../hooks/roulette";
import { useTelegramSdk } from "../../hooks/telegramSdk";
import { getChestPurchaseLink } from "../../api/chests/get-chest-purchase-link";
import { ChestType } from "../../types/chest/chest-type";
import { usePopup } from "../../hooks/popup";
import { ButtonCommon } from "../../components/button-common/ButtonCommon";
import { PopupChestContains } from "../../widgets/popup-chest-contains/PopupChestContains";
import { HeaderColor } from "../../components/popup-wrapper/types/header-color";
import { PolPickPages } from "../../types/pages.enum";
import { ChestRewardInfo } from "../../types/chest/chest-reward-info";
import { useChestInfo } from "../../hooks/chestInfo";
import { PolpickPageParams } from "../../types/pages-params.enum";

import TelegramStar from "../../../assets/img/svg/telegram-star.svg";

import styles from "./Chest.module.scss";

const POPUP_BG_OPTIONS: Record<ChestType, HeaderColor> = {
  CommonChest: "grey",
  EternalChest: "gold",
  GalaxyChest: "cherry",
  LegendaryChest: "starlight",
};

export const ChestPage = () => {
  const params = useParams() as Record<PolpickPageParams.CHEST_TYPE, ChestType>;
  const navigate = useNavigate();

  const [chestTypeParam] = useState(params.type);

  const [isRoll, setIsRoll] = useState<boolean>(false);

  const { openInvoiceLink } = useTelegramSdk();
  const { openPopup } = usePopup();
  const { chestRewards, onRoll, chestReward } = useRoulette(chestTypeParam);
  const { chestAmountAndPrice, chestsConfig, error, imageUrl } =
    useChestInfo(chestTypeParam);

  const buyChestForStars = async () => {
    const response = await getChestPurchaseLink(chestTypeParam);

    if (response === null) {
      return;
    }

    openInvoiceLink(response.link, onRoll);
  };

  const openChestContainsPopup = () => {
    const chestData = chestsConfig.find(
      (chest) => chest.type === chestTypeParam
    );

    if (chestData === undefined) {
      return;
    }

    openPopup({
      type: "chest-contains",
      data: {
        popupBg: POPUP_BG_OPTIONS[chestTypeParam],
        chestType: chestTypeParam,
        chestData,
      } satisfies PopupChestContains,
    });
  };

  const onButtonOpenClick = () => {
    if (isRoll) {
      return;
    }

    if (chestAmountAndPrice.amount > 0) {
      setIsRoll(true);

      onRoll();

      return;
    }

    buyChestForStars();
  };

  const rouletteStop = () => {
    setIsRoll(false);

    if (chestReward === null) {
      return;
    }

    const {
      reward: { openUrl, data },
    } = chestReward;

    const chestRewardInfo: ChestRewardInfo = {
      rewards: data,
      openUrl,
      chestType: chestTypeParam,
    };

    navigate(`${PolPickPages.CHEST_OPEN}`, {
      state: chestRewardInfo,
    });
  };

  return (
    <>
      {error !== null ? (
        <h3>{error}</h3>
      ) : (
        <div className={styles.chestPage}>
          <div className={styles.chestContainsContainer}>
            <ChestContains
              amount={chestAmountAndPrice.amount}
              type={chestTypeParam}
              imageUrl={imageUrl}
              chestContainsContent={
                <ButtonCommon
                  className={styles.openPopupNtn}
                  buttonColor="primary"
                  onClick={openChestContainsPopup}
                >
                  <div className={styles.chestContains}>chest contains</div>
                </ButtonCommon>
              }
            />
          </div>

          <div className={styles.wrapper}>
            <HorizontalRoulette
              chestRewardIndex={chestReward?.index}
              chestRewards={chestRewards}
              rouletteStop={rouletteStop}
            />
          </div>

          <div className={styles.openButtonWrapper} onClick={onButtonOpenClick}>
            <ButtonBigComponent
              buttonColor="primary"
              buttonContent={
                <div className={styles.openChestText}>
                  {chestAmountAndPrice.amount > 0 ? (
                    "Open"
                  ) : (
                    <div className={styles.openChestWithStart}>
                      Open for
                      <img
                        className={styles.telegramStar}
                        src={TelegramStar}
                        alt="telegram-star"
                      />
                      {chestAmountAndPrice.price % 1000 === 0
                        ? `${chestAmountAndPrice.price / 1000}K`
                        : chestAmountAndPrice.price}
                    </div>
                  )}
                </div>
              }
            />
          </div>
        </div>
      )}
    </>
  );
};
