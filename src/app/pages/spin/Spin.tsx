import { SlotMachine } from "./ui/slot-machine/SlotMachine";
import { SpinHeader } from "./ui/header/SpinHeader";
import { useSpinRoot } from "./SpinRoot";

import style from "./Spin.module.scss";
import { useLuckySpin } from "../../hooks/lucky-spin";

export const SpinPage = () => {
  const {
    animationTime,
    autopilotStatus,
    getAutopilotStatus,
    currentState,
    gameStarted,
    previousState,
    showResult,
    slotsResult,
    userState,
    onSpin,
  } = useSpinRoot();
  const { getLuckySpinStatus, luckySpinStatus } = useLuckySpin();

  return (
    <div className={style.spinPage}>
      <div className={style.container}>
        <SpinHeader
          autopilotStatus={autopilotStatus}
          luckySpinStatus={luckySpinStatus}
          getAutopilotStatus={getAutopilotStatus}
          getLuckySpinStatus={getLuckySpinStatus}
        />
      </div>

      <div className={style.spinContainer}>
        <SlotMachine
          gameStarted={gameStarted}
          showResult={showResult}
          userInfo={userState}
          currentState={currentState}
          previousState={previousState}
          slotsResult={slotsResult}
          animationTime={animationTime.current}
          spin={onSpin}
        />
      </div>
    </div>
  );
};
