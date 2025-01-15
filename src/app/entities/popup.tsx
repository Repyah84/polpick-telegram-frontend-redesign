import { usePopup } from "../hooks/popup";
import { PopupComponent } from "../components/popup/Popup";
import { PopupWrapper } from "../components/popup-wrapper/PopupWrapper";
import { PopupAutopilot } from "../widgets/popup-autopilot/PopupAutopilot";
import { PopupFriends } from "../widgets/popup-friends/PopupFriends";
// import { FriendInviteWidget } from "../widgets/friend-invite/FriendInvite";
// import { HistoryPopup } from "../widgets/history-popup/HistoryPopup";
// import { RewardsInfoPopup } from "../widgets/rewards-info-popup/RewardsInfoPopup";
// import { ChestExchangePopup } from "../widgets/chest-exchange-popup/ChestExchangePopup";
// import { RocketBotBuyWidget } from "../widgets/rocket-bot-buy/RocketBotBuyWidget";
// import { RocketBotClaimRewardsWidget } from "../widgets/rocket-bot-claim-rewards/RocketBotClaimRewardsWidget";
// import { RocketBotTimerWIdget } from "../widgets/rocket-bot-timer/RocketBotTimerWIdget";
// import { RocketUpdateWidget } from "../widgets/rocket-update/RocketUpdateWidget";
// import { RechargeEnergyWidget } from "../widgets/recharge-energy/RechargeEnergyWidget";
// import { DoubleRewardsWidget } from "../widgets/double-rewards/DoubleRewardsWidget";
// import { LuckySpinPopup } from "../widgets/lucky-spin-popup/LuckySpinPopup";
// import { OutOfEnergyPopup } from "../widgets/out-of-energy-popup/OutOfEnergyPopup";
// import { AotOfGoldPopup } from "../widgets/aot-of-gold-popup/AotOfGoldPopup";
// import { TutorialMultiplierPopup } from "../widgets/tutorial-multiplier-popup/TutorialMultiplierPopup";
// import { LeaderBoardRewardWinPopup } from "../widgets/leader-board-reward-win-popup/LeaderBoardRewardWinPopup";
// import { LeaderBoardRewardPopup } from "../widgets/leader-board-reward-popup/LeaderBoardRewardPopup";

export const PopupEntity = () => {
  const { popup, close } = usePopup();

  return (
    popup && (
      <>
        <PopupComponent hasPopup={popup.type === "autopilot"}>
          <PopupWrapper wrapperColor="darkBlue" closeFn={close}>
            <PopupAutopilot data={popup.data} />
          </PopupWrapper>
        </PopupComponent>
        <PopupComponent hasPopup={popup.type === "invite-friends"}>
          <PopupWrapper wrapperColor="blue" closeFn={close}>
            <PopupFriends data={popup.data} />
          </PopupWrapper>
        </PopupComponent>

        {/* <PopupComponent
          hasPopup={popup.type === "bets-history"}
          onCloseClick={close}
        >
          <PopupWrapper closeFn={close}>
            <HistoryPopup data={popup?.data} />
          </PopupWrapper>
        </PopupComponent> */}
        {/* 
        <PopupComponent hasPopup={popup.type === "rewards-info"}>
          <PopupWrapper closeFn={close} fill={true}>
            <RewardsInfoPopup data={popup?.data} closeFn={close} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent hasPopup={popup.type === "chest-exchange"}>
          <PopupWrapper closeFn={close}>
            <ChestExchangePopup data={popup?.data} action={action} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent hasPopup={popup.type === "store-rocket-bot-claim"}>
          <PopupWrapper closeFn={close}>
            <RocketBotClaimRewardsWidget data={popup.data} action={action} />
          </PopupWrapper>
        </PopupComponent> */}
        {/* 
        <PopupComponent hasPopup={popup.type === "store-rocket-bot-timer"}>
          <PopupWrapper closeFn={close}>
            <RocketBotTimerWIdget data={popup.data} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent hasPopup={popup.type === "store-rocket-bot-buy"}>
          <PopupWrapper closeFn={close}>
            <RocketBotBuyWidget data={popup.data} action={action} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent hasPopup={popup.type === "store-rocket-update"}>
          <PopupWrapper closeFn={close}>
            <RocketUpdateWidget data={popup.data} action={action} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent hasPopup={popup.type === "store-recharge-energy"}>
          <PopupWrapper closeFn={close}>
            <RechargeEnergyWidget data={popup.data} action={action} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent hasPopup={popup.type === "store-double-rewards"}>
          <PopupWrapper closeFn={close}>
            <DoubleRewardsWidget data={popup.data} action={action} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent hasPopup={popup.type === "store-lucky-spin"}>
          <PopupWrapper closeFn={close}>
            <LuckySpinPopup data={popup.data} action={action} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent hasPopup={popup.type === "out-of-energy"}>
          <PopupWrapper closeFn={close}>
            <OutOfEnergyPopup close={close} />
          </PopupWrapper>
        </PopupComponent> */}
        {/* 
        <PopupComponent hasPopup={popup.type === "store-out-of-gold-popup"}>
          <PopupWrapper closeFn={close}>
            <AotOfGoldPopup data={popup.data} close={close} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent
          itemPosition="end"
          hasPopup={popup.type === "tutorial-multiplier"}
        >
          <PopupWrapper bottom={200}>
            <TutorialMultiplierPopup action={action} />
          </PopupWrapper>
        </PopupComponent> */}

        {/* <PopupComponent
          itemPosition="end"
          hasPopup={popup.type === "leader-board-win-reward"}
        >
          <LeaderBoardRewardWinPopup data={popup.data} action={action} />
        </PopupComponent> */}

        {/* <PopupComponent
          itemPosition="end"
          hasPopup={popup.type === "leader-board-reward"}
        >
          <PopupWrapper bottom={0}>
            <LeaderBoardRewardPopup data={popup.data} action={action} />
          </PopupWrapper>
        </PopupComponent> */}
      </>
    )
  );
};
