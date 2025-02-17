import { SpinePlayer } from "@esotericsoftware/spine-player";
import { useEffect, useRef } from "react";
import { BuildProgress } from "./ui/progress/BuildProgress";
import { BuildTitle } from "./ui/title/BuildTitle";
import { ButtonBigComponent } from "../../components/button-big/ButtonBig";

import style from "./Build.module.scss";

export const BuildPage = () => {
  const spinContainer = useRef(null);

  const player = useRef<SpinePlayer | null>(null);

  const playerSuccess = (skinName: string) => (player: SpinePlayer) => {
    console.log("!!!!!!", player);

    console.log("@@@@@@", player.animationState?.data);

    const skeleton = player.skeleton;

    if (skeleton === null) {
      return;
    }

    skeleton.setSkinByName(skinName);
  };

  const updateSkin = () => {
    if (spinContainer.current === null || player.current === null) {
      console.log("updateSkin_return");

      return;
    }

    console.log("updateSkin");

    player.current.skeleton?.setSkinByName("7.Helmet_Upgrade_Backpack");
  };

  useEffect(() => {
    if (spinContainer.current === null) {
      return;
    }

    player.current = new SpinePlayer(spinContainer.current, {
      preserveDrawingBuffer: true,
      skeleton: "/LuckyRocket_Character_Astronaut.json",
      atlas: "/LuckyRocket_Character_Astronaut.atlas.txt",
      animation: "idle",
      showControls: false,
      showLoading: false,
      backgroundColor: "transparent",
      success: playerSuccess("1.Base"),
    });

    return () => {
      if (player.current === null) {
        return;
      }

      player.current.dispose();

      player.current = null;
    };
  }, []);

  return (
    <div className={style.buildPage}>
      <BuildTitle />

      <BuildProgress />

      <div ref={spinContainer} className={style.animation}></div>

      <div className={style.action}>
        <ButtonBigComponent
          onClick={updateSkin}
          buttonColor="accept"
          buttonContent={<span>collect</span>}
        />
      </div>
    </div>
  );
};
