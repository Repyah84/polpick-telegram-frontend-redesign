import { usePopup } from "../hooks/popup";
import { PopupComponent } from "../components/popup/Popup";
import { PopupWrapper } from "../components/popup-wrapper/PopupWrapper";
import { PopupAutopilot } from "../widgets/popup-autopilot/PopupAutopilot";
import { PopupFriends } from "../widgets/popup-friends/PopupFriends";
import { PopupNotEnoughEnergy } from "../widgets/popup-not-enough-energy/PopupNotEnoughEnergy";
import { PopupGameHistory } from "../widgets/popup-game-history/PopupGameHistory";
import { PopupChestContains } from "../widgets/popup-chest-contains/PopupChestContains";
import { HeaderColor } from "../components/popup-wrapper/types/header-color";
import { PopupOpenChest } from "../widgets/popup-open-chest/PopupOpenChest";
import { PopupChestOpenResult } from "../widgets/popup-chest-open-result/PopupChestOpenResult";
import { PopupDailyReward } from "../widgets/popup-daily-reward/PopupDailyReward";
import { PopupWithdraw } from "../widgets/popup-withdraw/PopupWithdraw";
import { PopupWithdrawResult } from "../widgets/popup-withdraw-result/PopupWithdrawResult";
import { PopupLuckySpin } from "../widgets/lucky-spin/PopupLuckySpin";
import { PopupTutorialChestOpen } from "../widgets/popup-tutorial-chest-open/PopupTutorialChestOpen";
import { memo } from "react";
import { useViewport } from "../hooks/viewport";

export const PopupEntity = memo(() => {
  const { popup, close, action } = usePopup();
  const { changePopupPosition, popupPosition } = useViewport();

  return (
    popup && (
      <>
        <PopupComponent hasPopup={popup.type === "autopilot"}>
          <PopupWrapper wrapperColor="darkBlue" closeFn={close}>
            <PopupAutopilot data={popup.data} onClose={close} />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent hasPopup={popup.type === "lucky-spin"}>
          <PopupWrapper wrapperColor="lightBlue" closeFn={close}>
            <PopupLuckySpin data={popup.data} onClose={close} />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent hasPopup={popup.type === "invite-friends"}>
          <PopupWrapper wrapperColor="blue" closeFn={close}>
            <PopupFriends data={popup.data} />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent hasPopup={popup.type === "out-of-energy"}>
          <PopupWrapper wrapperColor="violet" closeFn={close}>
            <PopupNotEnoughEnergy />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent hasPopup={popup.type === "chest-contains"}>
          <PopupWrapper
            wrapperColor={(popup.data as { popupBg: HeaderColor })?.popupBg}
            closeFn={close}
          >
            <PopupChestContains data={popup.data} />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent hasPopup={popup.type === "bets-history"}>
          <PopupWrapper top={150} wrapperColor="violet" closeFn={close}>
            <PopupGameHistory data={popup.data} />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent hasPopup={popup.type === "chest-open"}>
          <PopupWrapper wrapperColor="violet" closeFn={close}>
            <PopupOpenChest data={popup.data} action={action} close={close} />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent hasPopup={popup.type === "chest-open-result"}>
          <PopupWrapper wrapperColor="violet" closeFn={close}>
            <PopupChestOpenResult action={action} close={close} />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent hasPopup={popup.type === "daily-rewards"}>
          <PopupWrapper wrapperColor="darkBlueX" closeFn={close}>
            <PopupDailyReward data={popup.data} />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent
          itemPosition={popupPosition}
          hasPopup={popup.type === "withdraw"}
        >
          <PopupWrapper wrapperColor="darkGreen" closeFn={close}>
            <PopupWithdraw
              data={popup.data}
              close={close}
              action={action}
              changePopupPosition={changePopupPosition}
            />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent hasPopup={popup.type === "withdraw-result"}>
          <PopupWrapper
            wrapperColor={(popup.data as { popupBg: HeaderColor })?.popupBg}
            closeFn={close}
          >
            <PopupWithdrawResult data={popup.data} />
          </PopupWrapper>
        </PopupComponent>

        <PopupComponent
          hasOverlay={false}
          hasPopup={popup.type === "tutorial-chest-open"}
        >
          <PopupWrapper wrapperColor="violet">
            <PopupTutorialChestOpen close={close} />
          </PopupWrapper>
        </PopupComponent>
      </>
    )
  );
});
