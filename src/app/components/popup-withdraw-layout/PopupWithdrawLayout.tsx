import { DetailedHTMLProps, HTMLAttributes, ReactNode } from "react";
import { mergeClassNames } from "../../libs/spinner/utils";
import { OrionComponent } from "../orion/Orion";

import imageBg from "../../../assets/img/webp/wallet-bg-image.webp";

import style from "./PopupWithdrawLayout.module.scss";

type Props = DetailedHTMLProps<
  HTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> & {
  readonly image: ReactNode;
};

export const PopupWithdrawLayout = ({
  className,
  children,
  image,
  ...props
}: Props) => {
  return (
    <div
      className={mergeClassNames(style.popupWithdrawLayout, className)}
      {...props}
    >
      <div className={style.imageContainer}>
        {image}

        <img className={style.image} src={imageBg} width={249} />

        <OrionComponent
          orionOpacity={0.2}
          orionColor="green"
          orionType="lg"
          className={style.orion}
        />
      </div>

      {children}
    </div>
  );
};
