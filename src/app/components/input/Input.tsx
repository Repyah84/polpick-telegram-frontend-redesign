import { InputHTMLAttributes, useState, type ReactNode } from "react";

import style from "./input.module.scss";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  readonly inputSize?: "medium" | "large";
  readonly inputPrefix?: ReactNode;
  readonly inputPostfix?: ReactNode;
  readonly error?: boolean;
}

export const InputComponent = ({
  error,
  inputPrefix,
  inputPostfix,
  inputSize = "large",
  ...props
}: Props) => {
  const [touched, setTouched] = useState(false);

  const hasError = touched && error ? "true" : "false";

  const onBlur = () => {
    setTouched(true);
  };

  return (
    <label
      input-size={inputSize}
      is-error={hasError}
      className={style.inputComponent}
    >
      {inputPrefix}

      <input onBlur={onBlur} className={style.input} {...props} />

      <div className={style.postfix}>{inputPostfix}</div>
    </label>
  );
};
