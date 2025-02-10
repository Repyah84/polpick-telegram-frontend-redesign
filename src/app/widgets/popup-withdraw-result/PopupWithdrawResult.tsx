import { useState } from "react";
import { PopupWithdrawLayout } from "../../components/popup-withdraw-layout/PopupWithdrawLayout";
import { HeaderColor } from "../../components/popup-wrapper/types/header-color";

import image from "../../../assets/img/webp/two-usdt.webp";

import style from "./PopupWithdrawResult.module.scss";

export const getRandomStatus = (): PopupWithdrawResultType => {
  const statuses: Array<PopupWithdrawResultType> = [
    "success",
    "pending",
    "error",
  ];

  return statuses[Math.floor(Math.random() * statuses.length)];
};

type PopupWithdrawResultType = "success" | "pending" | "error";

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
      "Lorem ipsum dolor sit amet consectetur. Volutpat sit ut scelerisque malesuada consequat hac est viverra. In sem maecenas aenean nam semper commodo.",
  },
  pending: {
    title: "withdrawal is pending",
    description:
      "Lorem ipsum dolor sit amet consectetur. Volutpat sit ut scelerisque malesuada consequat hac est viverra. In sem maecenas aenean nam semper commodo.",
  },
  success: {
    title: "Successful withdrawal",
    description:
      "Lorem ipsum dolor sit amet consectetur. Volutpat sit ut scelerisque malesuada consequat hac est viverra. In sem maecenas aenean nam semper commodo.",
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
