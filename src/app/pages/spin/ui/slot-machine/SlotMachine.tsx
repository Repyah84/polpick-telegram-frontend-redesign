import { useRef, useEffect, useState, useMemo } from "react";
import { SlotCounter } from "../../../../libs/spinner/core/slotCounter";
import { SlotCounterRef } from "../../../../libs/spinner/types/common";
import { SlotItem } from "./ui/slot-item/SlotItem";
import { SlotButton } from "./ui/button/SpinButton";
import { SlotsItem } from "./ui/slots-item/SlotsItem";
import { SlotsEnergy } from "./ui/energy/Energy";
import { SlotsPans } from "./ui/pans/Pans";
import { SlotsTopItem } from "./ui/header/SlotsHeader";
import { PolPickUserInfo } from "../../../../types/user/user-info";
import { PolPickSlot } from "../../../../types/slot-machine/slot";
import { PolPickSlotMachineSpin } from "../../../../types/slot-machine/spin";
import { SlotsProgress } from "./ui/progress/Progress";
import { PolPickSlotValue } from "../../../../types/slot-machine/slot-value";
import { getRandomItemFromArray } from "../../../../utils/get-random-item-from-array";
import {
  ANIMATION_LIST_LONG,
  ANIMATION_LIST_SHORT,
} from "../../SlotsAnimations";
import {
  slotImage,
  coin,
  coinTreasure,
  commonChest,
  legendaryChest,
  energyRefill,
  multiplier2x,
  multiplier3x,
  multiplier5x,
} from "../../../../layout/app-layout/AppImages";
import { useLongPress } from "../../../../hooks/long-press";
import { useSpinSounds } from "../../SpinSounds";
import { useSpinResult } from "../../SpinResult";

import style from "./SlotMachine.module.scss";

interface Props {
  readonly gameStarted: boolean;
  readonly userInfo: PolPickUserInfo | null;
  readonly previousState: PolPickSlot[];
  readonly currentState: PolPickSlot[];
  readonly slotsResult: PolPickSlotMachineSpin | null;
  readonly showResult: boolean;
  readonly animationTime: number;
  readonly spin: () => Promise<PolPickSlotMachineSpin | null>;
}

export const SlotMachine = ({
  userInfo,
  slotsResult,
  currentState,
  previousState,
  showResult,
  animationTime,
  gameStarted,
  spin,
}: Props) => {
  const images = useRef<Map<PolPickSlotValue, string>>(
    new Map([
      ["coin_bag", coin],
      ["coin_treasure", coinTreasure],
      ["common_chest", commonChest],
      ["legendary_chest", legendaryChest],
      ["energy_refill", energyRefill],
      ["multiplier_2x", multiplier2x],
      ["multiplier_3x", multiplier3x],
      ["multiplier_5x", multiplier5x],
      ["energy_fixed", energyRefill],
    ])
  );

  const counterRef = useRef<SlotCounterRef>(null);
  const wrapperRef = useRef(null);
  const getImages = useRef(Array.from(images.current.values()));

  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  const { handlers, isLongPress, setIsLongPress } = useLongPress(300);
  const { setSlotSpinStep, startPlaySound } = useSpinSounds(
    gameStarted,
    showResult,
    slotsResult
  );

  const animations = useMemo(
    () =>
      animationTime === 3000
        ? ANIMATION_LIST_LONG(animationTime)
        : ANIMATION_LIST_SHORT(animationTime),
    [animationTime]
  );

  const currentList = useMemo(() => {
    const list = getImages.current;

    return Array(3)
      .fill("")
      .map(() => [
        getRandomItemFromArray(list),
        getRandomItemFromArray(list),
        getRandomItemFromArray(list),
      ]);
  }, [currentState]);

  const currentValue = useMemo(() => {
    const newList = currentState.map(
      ({ value }) => images.current.get(value) || ""
    );

    currentList.forEach((list, index) => {
      list.splice(1, 1, newList[index]);
    });

    return currentList;
  }, [currentState]);

  const previousValue = useMemo(() => currentValue, [previousState]);

  useEffect(() => {
    const element = wrapperRef.current;

    if (element === null) {
      return;
    }

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width, height } = entry.contentRect;

        setDimensions({ width: width / 3, height: height / 3 });
      }
    });

    resizeObserver.observe(element);

    return () => {
      resizeObserver.unobserve(element);
    };
  }, []);

  const spinStart = async () => {
    const result = await spin();

    if (result === null) {
      return;
    }

    startPlaySound("slotReelStart");

    counterRef.current?.startAnimation();
  };

  const stopAutoSpin = () => {
    setIsLongPress(false);
  };

  const onSpin = () => {
    startPlaySound("slotSpinButton");

    if (gameStarted) {
      return;
    }

    spinStart();
  };

  const slotAnimationEnd = () => {
    setSlotSpinStep((value) => value + 1);
  };

  useSpinResult(
    isLongPress,
    showResult,
    userInfo,
    slotsResult,
    spinStart,
    stopAutoSpin
  );

  return (
    <div className={style.slots}>
      <img className={style.image} src={slotImage} />

      <div className={style.topItem}>
        <SlotsTopItem
          showResult={showResult}
          rewardValue={slotsResult?.reward?.name}
          totalCoins={slotsResult?.totalCoins}
        />
      </div>

      <div className={style.pans}>
        <SlotsPans />
      </div>

      <div ref={wrapperRef} className={style.slotBox}>
        <div className={style.mask}>
          <div className={style.makItemOne} />
          <div className={style.makItemTwo} />

          <div className={style.maskLinerOne} />
          <div className={style.maskLinerTow} />
        </div>

        <div className={style.slotsWrapper} onTransitionEnd={slotAnimationEnd}>
          <SlotCounter
            ref={counterRef}
            slotAnimations={animations}
            direction="top-down"
            autoAnimationStart={false}
            startValue={[
              <SlotItem {...dimensions} value={previousValue[0]} />,
              <SlotItem {...dimensions} value={previousValue[1]} />,
              <SlotItem {...dimensions} value={previousValue[2]} />,
            ]}
            value={[
              <SlotItem {...dimensions} value={currentValue[0]} />,
              <SlotItem {...dimensions} value={currentValue[1]} />,
              <SlotItem {...dimensions} value={currentValue[2]} />,
            ]}
            dummyCharacters={[
              <SlotItem {...dimensions} value={currentList[0]} />,
              <SlotItem {...dimensions} value={currentList[1]} />,
              <SlotItem {...dimensions} value={currentList[2]} />,
            ]}
          />
        </div>
      </div>

      <div className={style.progress}>
        <SlotsProgress
          currentEnergy={userInfo?.energy || 0}
          maxEnergy={userInfo?.maxEnergy || 0}
        />
      </div>

      <div className={style.energy}>
        <SlotsEnergy
          energy={userInfo?.energy || 0}
          maxEnergy={userInfo?.maxEnergy || 0}
        />
      </div>

      <div className={style.slotsItem}>
        <SlotsItem
          showTimer={userInfo !== null && userInfo.energy < userInfo.maxEnergy}
          time={userInfo?.energyRefillTime || 0}
        />
      </div>

      <div className={style.action}>
        <SlotButton
          state={isLongPress ? "isHandle" : "default"}
          isGameRun={isLongPress}
          {...handlers}
          onClick={onSpin}
        />
      </div>
    </div>
  );
};
