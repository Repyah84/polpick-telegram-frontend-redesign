import { ChangeEvent, useState } from "react";
import { PopupWithdrawLayout } from "../../components/popup-withdraw-layout/PopupWithdrawLayout";
import { PopupWithdrawHero } from "./ui/hero/PopupWithdrawHero";
import { PopupWithdrawProgress } from "./ui/progress/PopupWithdrawProgress";
import { PopupWithdrawInput } from "./ui/input/PopupWithdrawInput";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";

import style from "./PopupWithdraw.module.scss";

export interface PopupWithdrawData {
  readonly userLevel: number;
  readonly currencyBalance: number;
  readonly minCurrencyValue: number;
  readonly userLevelAllowance: number;
  readonly userLevelProgress: number;
}

export const PopupWithdraw = ({ data }: { data: unknown }) => {
  const [
    {
      userLevel,
      currencyBalance,
      minCurrencyValue,
      userLevelAllowance,
      userLevelProgress,
    },
  ] = useState(data as PopupWithdrawData);

  const [value, setValue] = useState<undefined | number>();

  const valueChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = Number(e.target.value);

    setValue(value);
  };

  const validator = (value: number | undefined | number) =>
    value !== undefined && value !== null && value >= minCurrencyValue;

  const onWithdrawClick = () => {
    if (!isUserLevelEnough || !validator(value)) {
      return;
    }

    console.log("Withdraw");
  };

  const isUserLevelEnough = userLevel >= userLevelAllowance;

  const error = !validator(value) && "Not enough USDT error";

  return (
    <div className={style.popupWithdraw}>
      <PopupWithdrawLayout>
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
