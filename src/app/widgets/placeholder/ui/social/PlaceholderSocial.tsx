import { DetailedHTMLProps, HTMLAttributes } from "react";
import { mergeClassNames } from "../../../../libs/spinner/utils";

import x from "../../../../../assets/img/svg/public/twitter-outline.svg";
import discord from "../../../../../assets/img/svg/public/discord-outline.svg";
import telegram from "../../../../../assets/img/svg/public/telegram-outline.svg";

import style from "./PlaceholderSocial.module.scss";

interface ActionData {
  readonly title: string;
  readonly link: string;
  readonly icon: string;
}

const actionData: ActionData[] = [
  {
    icon: x,
    title: "X",
    link: "https://x.com/LuckyRocketApp",
  },
  {
    icon: telegram,
    title: "Telegram",
    link: "https://t.me/luckyrocketapp",
  },
  {
    icon: discord,
    title: "Discord",
    link: "/",
  },
];

type Props = DetailedHTMLProps<HTMLAttributes<HTMLDivElement>, HTMLDivElement>;

export const PlaceholderSocial = ({ className, ...props }: Props) => {
  return (
    <div
      className={mergeClassNames(style.placeholderSocial, className)}
      {...props}
    >
      {actionData.map(({ icon, link }) => (
        <a href={link} target="_blank" key={link} className={style.item}>
          <img src={icon} height={22} />
        </a>
      ))}
    </div>
  );
};
