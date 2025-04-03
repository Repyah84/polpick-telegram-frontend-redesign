import { ChangeEvent, useState } from "react";
import { PopupWithdrawLayout } from "../../components/popup-withdraw-layout/PopupWithdrawLayout";
import { PopupWithdrawHero } from "./ui/hero/PopupWithdrawHero";
import { PopupWithdrawProgress } from "./ui/progress/PopupWithdrawProgress";
import { PopupWithdrawInput } from "./ui/input/PopupWithdrawInput";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";
import { useTonAddress } from "@tonconnect/ui-react";
import { WithdrawBody } from "../../types/withdraw/withdraw-body";

import tonImage from "../../../assets/img/webp/USDT.webp";

import style from "./PopupWithdraw.module.scss";

export interface PopupWithdrawData {
  readonly userLevel: number;
  readonly currencyBalance: number;
  readonly minCurrencyValue: number;
  readonly userLevelAllowance: number;
  readonly userLevelProgress: number;
}

export const PopupWithdraw = ({
  data,
  action,
  close,
  changePopupPosition,
}: {
  data: unknown;
  action: (value: WithdrawBody) => Promise<void>;
  close: () => void;
  changePopupPosition: (position: "up" | "down") => void;
}) => {
  const [
    {
      userLevel,
      currencyBalance,
      minCurrencyValue,
      userLevelAllowance,
      userLevelProgress,
    },
  ] = useState(data as PopupWithdrawData);
  const rawAddress = useTonAddress();
  const [value, setValue] = useState<undefined | number>();
  const [isPending, setIsPending] = useState(false);

  const valueChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);

    setValue(value);
  };

  const validatorRequired = (value: number | undefined) =>
    value !== undefined && value !== null;

  const validatorMin = (value: number) => value >= minCurrencyValue;

  const validatorMax = (value: number) => value <= currencyBalance;

  const onWithdrawClick = () => {
    if (
      !isUserLevelEnough ||
      !validatorRequired(value) ||
      !validatorMin(value) ||
      !validatorMax(value) ||
      isPending
    ) {
      return;
    }

    setIsPending(true);

    action({
      withdrawAmountUSDT: value,
      recipientsAddress: rawAddress,
    }).finally(() => setIsPending(false));

    close();
  };

  const error =
    !validatorRequired(value) ||
    (!validatorMax(value) && "Not enough USDT") ||
    (!validatorMin(value) && `Minimum withdrawal is ${minCurrencyValue} USDT`);

  const isUserLevelEnough = userLevel >= userLevelAllowance;

  return (
    <div className={style.popupWithdraw}>
      <PopupWithdrawLayout
        hasBgImage={true}
        image={
          <img width={100} className={style.image} src={tonImage} alt="USDT" />
        }
      >
        <div className={style.content}>
          <div className={style.titleContainer}>
            <span className={style.title}>USDT</span>

            <span className={style.subtitle}>BALANCE</span>
          </div>

          {!isUserLevelEnough && (
            <PopupWithdrawProgress
              className={style.progressUserLevel}
              userLevel={userLevel}
              userLevelAllowance={userLevelAllowance}
              userLevelProgress={userLevelProgress}
            />
          )}

          <PopupWithdrawHero
            className={style.hero}
            currency="USDT"
            currentBalance={currencyBalance}
            minCurrencyValue={minCurrencyValue}
          />

          {isUserLevelEnough && (
            <PopupWithdrawInput
              hasError={error}
              inputValue={value}
              valueChange={valueChange}
              className={style.input}
              changePopupPosition={changePopupPosition}
            />
          )}
        </div>

        <div has-level={isUserLevelEnough.toString()} className={style.action}>
          <ButtonBigComponent
            onClick={onWithdrawClick}
            buttonColor="secondary"
            buttonContent={
              <span>
                {isUserLevelEnough
                  ? "Withdraw"
                  : `Reach level ${userLevelAllowance}`}
              </span>
            }
          />
        </div>
      </PopupWithdrawLayout>
    </div>
  );
};
