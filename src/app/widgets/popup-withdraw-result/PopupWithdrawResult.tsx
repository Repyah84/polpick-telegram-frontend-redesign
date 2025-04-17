import { useState } from "react";
import { PopupWithdrawLayout } from "../../components/popup-withdraw-layout/PopupWithdrawLayout";
import { HeaderColor } from "../../components/popup-wrapper/types/header-color";
import { PopupWithdrawResultType } from "../../types/withdraw/popup-withdraw-result-type";

import image from "../../../assets/img/webp/two-usdt.webp";

import style from "./PopupWithdrawResult.module.scss";

interface Typography {
  readonly title: string;
  readonly description: string;
}

export interface PopupWithdrawResultData {
  readonly resultType: PopupWithdrawResultType;
  readonly popupBg: HeaderColor;
}

const RESULT_TITLES: { [ket in PopupWithdrawResultType]: Typography } = {
  error: {
    title: "oops...Withdrawal went wrong",
    description:
      "Error detected! Your balance is untouched, but we couldn’t send the funds. Reboot and retry.",
  },
  pending: {
    title: "withdrawal pending",
    description: "Please wait...",
  },
  success: {
    title: "Successful withdrawal",
    description:
      "Your crypto capsule has landed safely. Funds secured.Time to gear up for your next interstellar mission!",
  },
};

export const PopupWithdrawResult = ({ data }: { data: unknown }) => {
  const [{ resultType }] = useState(data as PopupWithdrawResultData);

  return (
    <div className={style.popupWithdrawResult}>
      <PopupWithdrawLayout
        hasBgImage={resultType !== "error"}
        image={<img className={style.image} src={image} width={100} />}
      >
        <div className={style.content}>
          <h2 className={style.title}>{RESULT_TITLES[resultType].title}</h2>

          <p className={style.description}>
            {RESULT_TITLES[resultType].description}
          </p>
        </div>
      </PopupWithdrawLayout>
    </div>
  );
};
