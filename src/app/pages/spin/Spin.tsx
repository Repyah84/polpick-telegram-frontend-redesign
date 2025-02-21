import { SlotMachine } from "./ui/slot-machine/SlotMachine";
import { SpinHeader } from "./ui/header/SpinHeader";
import { useSpinRoot } from "./SpinRoot";

import { useLuckySpin } from "../../hooks/lucky-spin";
import { useAutopilot } from "../../hooks/autopilot";

import style from "./Spin.module.scss";

export const SpinPage = () => {
  const {
    animationTime,
    currentState,
    gameStarted,
    previousState,
    showResult,
    slotsResult,
    userState,
    onSpin,
  } = useSpinRoot();

  const { getLuckySpinStatus, luckySpinStatus } = useLuckySpin();
  const { autopilotStatus, getAutopilotStatus } = useAutopilot();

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
