import style from "./AnimatedText.module.scss";

import coinSvg from "../../../assets/img/svg/coin.svg";

type AnimatedTextProps = {
  readonly textPartFirst: string;
  readonly textPartSecond: string;
  readonly hasMultiplayer: boolean;
};

const AnimatedText = ({
  textPartFirst,
  textPartSecond,
  hasMultiplayer,
}: AnimatedTextProps) => {
  return (
    <div className={style.container}>
      <div className={style.textPrefix}>
        {textPartFirst.split("").map((char, index, arr) => {
          const reverseIndex = arr.length - index - 1;

          return (
            <span
              key={`${char}-${index}`}
              className={style.letter}
              style={{
                animationDelay: `${index * 0.1}s, ${reverseIndex * 0.1}s`,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </div>

      <div
        className={style.coins}
        style={{
          animationDelay: `${0.3}s`,
        }}
      >
        <img width={20} height={20} src={coinSvg} alt="coin" />
      </div>

      <div
        has-multiplayer={hasMultiplayer.toString()}
        className={style.textPostFix}
      >
        {textPartSecond.split("").map((char, index, arr) => {
          const reverseIndex = arr.length - index - 1;

          return (
            <span
              key={`${char}-${index}`}
              className={style.letterCoin}
              style={{
                animationDelay: `${index * 0.15}s, ${reverseIndex * 0.05}s`,
              }}
            >
              {char === " " ? "\u00A0" : char}
            </span>
          );
        })}
      </div>
    </div>
  );
};

export default AnimatedText;
