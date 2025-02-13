import { SlotMachine } from "./ui/slot-machine/SlotMachine";
import { SpinHeader } from "./ui/header/SpinHeader";
import { useSpinRoot } from "./SpinRoot";

import style from "./Spin.module.scss";

export const SpinPage = () => {
  const {
    animationTime,
    autopilotStatus,
    currentState,
    gameStarted,
    previousState,
    showResult,
    slotsResult,
    userState,
    onSpin,
  } = useSpinRoot();

  return (
    <div className={style.spinPage}>
      <div className={style.container}>
        <SpinHeader autopilotStatus={autopilotStatus} />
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
