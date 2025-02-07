import { ChangeEvent, DetailedHTMLProps, HTMLAttributes } from "react";
import { InputComponent } from "../../../../components/input/Input";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import style from "./PopupWithdrawInput.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly inputValue?: number;
  readonly hasError: string | boolean;
  readonly valueChange: (e: ChangeEvent<HTMLInputElement>) => void;
};

export const PopupWithdrawInput = ({
  hasError,
  inputValue,
  valueChange,
  className,
  ...props
}: Props) => {
  return (
    <div
      className={mergeClassNames(style.popupWithdrawInput, className)}
      {...props}
    >
      <p className={style.title}>Set the amount TO WITHDRAW</p>

      <InputComponent
        placeholder="Type amount"
        type="number"
        defaultValue={inputValue}
        error={hasError}
        inputPostfix={<span>USDT</span>}
        onChange={valueChange}
      />
    </div>
  );
};
