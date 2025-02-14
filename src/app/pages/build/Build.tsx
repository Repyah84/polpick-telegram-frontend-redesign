import { SpinePlayer } from "@esotericsoftware/spine-player";
import { useEffect, useRef } from "react";
import { BuildProgress } from "./ui/progress/BuildProgress";
import { BuildTitle } from "./ui/title/BuildTitle";

import style from "./Build.module.scss";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";

export const BuildPage = () => {
  const spinContainer = useRef(null);

  useEffect(() => {
    if (spinContainer.current === null) {
      return;
    }

    const playerTwo: SpinePlayer = new SpinePlayer(spinContainer.current, {
      preserveDrawingBuffer: true,
      skeleton: "/LuckyRocket_Character_Astronaut.json",
      atlas: "/LuckyRocket_Character_Astronaut.atlas.txt",
      animation: "level up",
      showControls: false,
      showLoading: false,
      success: (player) => {
        console.log("@@@@@@", player.animationState?.data);

        const skeleton = player.skeleton;

        if (skeleton === null) {
          return;
        }

        skeleton.setSkinByName("default");

        // setTimeout(() => {
        // }, 3000);
      },
    });

    return () => {
      playerTwo.dispose();
    };
  }, []);

  return (
    <div className={style.buildPage}>
      <BuildTitle />

      <BuildProgress />

      <div ref={spinContainer} className={style.animation}></div>

      <div className={style.action}>
        <ButtonBigComponent
          buttonColor="accept"
          buttonContent={<span>collect</span>}
        />
      </div>
    </div>
  );
};
