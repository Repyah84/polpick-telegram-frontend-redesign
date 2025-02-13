import { SpinePlayer } from "@esotericsoftware/spine-player";
import { useEffect, useRef } from "react";

import style from "./Build.module.scss";

export const BuildPage = () => {
  const spinContainer = useRef(null);
  const spinContainerTwo = useRef(null);

  useEffect(() => {
    if (spinContainer.current === null || spinContainerTwo.current === null) {
      return;
    }

    const playerTwo: SpinePlayer = new SpinePlayer(spinContainerTwo.current, {
      preserveDrawingBuffer: true,
      skeleton: "/LuckyRocket_Character_Astronaut.json",
      atlas: "/LuckyRocket_Character_Astronaut.atlas.txt",
      animation: "idle",
      showControls: false,
      showLoading: false,
      success: (player) => {
        console.log("@@@@@@", player.animationState?.data.skeletonData);

        const skeleton = player.skeleton;

        if (skeleton === null) {
          return;
        }

        setTimeout(() => {
          skeleton.setSkinByName("2.Helmet_Upgrade");
        }, 3000);
      },
    });

    return () => {
      playerTwo.dispose();
    };
  }, []);
  return (
    <div className="__polpick-page__">
      <h2>Build Page</h2>

      <div ref={spinContainer} className={style.animation}></div>

      <div ref={spinContainerTwo} className={style.animation}></div>
    </div>
  );
};
