import { InputHTMLAttributes, useState, type ReactNode } from "react";

import style from "./input.module.scss";

interface Props extends InputHTMLAttributes<HTMLInputElement> {
  readonly inputPrefix?: ReactNode;
  readonly inputPostfix?: ReactNode;
  readonly error?: string | boolean;
}

export const InputComponent = ({
  error,
  inputPrefix,
  inputPostfix,
  ...props
}: Props) => {
  const [touched, setTouched] = useState(false);

  const hasError = touched && error ? "true" : "false";

  const onBlur = () => {
    setTouched(true);
  };

  return (
    <label is-error={hasError} className={style.inputComponent}>
      {inputPrefix}

      <input onBlur={onBlur} className={style.input} {...props} />

      {inputPostfix}

      <span className={style.error}>{error}</span>
    </label>
  );
};
