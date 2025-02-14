// import { SpinePlayer } from "@esotericsoftware/spine-player";
// import { useEffect, useRef } from "react";

import style from "./Build.module.scss";
import { BuildProgress } from "./ui/progress/BuildProgress";
import { BuildTitle } from "./ui/title/BuildTitle";

export const BuildPage = () => {
  // const spinContainer = useRef(null);
  // const spinContainerTwo = useRef(null);

  // useEffect(() => {
  //   if (spinContainer.current === null || spinContainerTwo.current === null) {
  //     return;
  //   }

  //   const playerTwo: SpinePlayer = new SpinePlayer(spinContainerTwo.current, {
  //     preserveDrawingBuffer: true,
  //     skeleton: "/LuckyRocket_Character_Astronaut.json",
  //     atlas: "/LuckyRocket_Character_Astronaut.atlas.txt",
  //     animation: "idle",
  //     showControls: false,
  //     showLoading: false,
  //     success: (player) => {
  //       console.log("@@@@@@", player.animationState?.data);

  //       const skeleton = player.skeleton;

  //       if (skeleton === null) {
  //         return;
  //       }

  //       setTimeout(() => {
  //         skeleton.setSkinByName("default");
  //       }, 3000);
  //     },
  //   });

  //   return () => {
  //     playerTwo.dispose();
  //   };
  // }, []);

  return (
    <div className={style.buildPage}>
      <BuildTitle />

      <BuildProgress />
      {/* 
      <div ref={spinContainer} className={style.animation}></div>

      <div ref={spinContainerTwo} className={style.animation}></div> */}
    </div>
  );
};
