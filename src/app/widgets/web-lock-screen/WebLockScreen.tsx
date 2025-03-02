import { ImageWrapper } from "../../components/image-wrapper/ImageWrapper";

import imageCode from "../../../assets/img/webp/code.webp";
import telegramIcon from "../../../assets/img/svg/public/telegram.svg";
import instagramIcon from "../../../assets/img/svg/public/instagram.svg";
import facebookIcon from "../../../assets/img/svg/public/facebook.svg";
import polpickIcon from "../../../assets/img/svg/public/pol-pcik.svg";

import style from "./WebLockScreen.module.scss";

interface ActionData {
  readonly title: string;
  readonly link: string;
  readonly icon: string;
}

export const WebLockScreenWidget = () => {
  const actionData: ActionData[] = [
    {
      icon: telegramIcon,
      title: "Telegram",
      link: "https://t.me/luckyrocketapp",
    },
    {
      icon: instagramIcon,
      title: "Instagram",
      link: "https://www.instagram.com/luckyrocketofficial/",
    },
    {
      icon: facebookIcon,
      title: "X",
      link: "https://x.com/LuckyRocketApp",
    },
    {
      icon: polpickIcon,
      title: "Website",
      link: "https://www.luckyrocket.io/",
    },
  ];

  return (
    <div className={style.webLockScreen}>
      <h2 className={style.title}>
        Best experienced on mobile. Play on your phone
      </h2>

      <ImageWrapper
        width={220}
        height={220}
        top={-64}
        right={-80}
        bottom={0}
        left={-80}
      >
        <img src={imageCode} alt="Code" />
      </ImageWrapper>

      <div className={style.action}>
        {actionData.map((item, index) => (
          <a
            href={item.link}
            target="_blank"
            key={index}
            className={style.item}
          >
            <img width={20} height={20} src={item.icon} />

            <span className={style.itemTitle}>{item.title}</span>
          </a>
        ))}
      </div>
    </div>
  );
};
