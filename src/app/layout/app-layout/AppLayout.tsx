import { PopupContext } from "../../contexts/popup";
import { SnackbarContext } from "../../contexts/snackbar";
import { SoundContext } from "../../contexts/sound";
import { NavbarWidget } from "../../widgets/nav-bar/NavBar";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { PopupEntity } from "../../entities/popup";
import { LeaderboardContext } from "../../contexts/leaderboard";
import { StoreContext } from "../../contexts/store";
import { QuestContext } from "../../contexts/quest";
import { TopBarDynamic } from "../../widgets/top-bar-dynamic/TopBarDynamic";
import { UserContext } from "../../contexts/user";
import { MeteorCounter } from "../../entities/meteor-counter";
import { BgAnimation } from "../../widgets/bg-animation/BgAnimation";
import { TonConnect } from "../../entities/ton";
import { WebsocketsContext } from "../../contexts/websockets";
import { Animation } from "../../widgets/animation/Animation";
import { GameContext } from "../../contexts/games";
import { LottieContext } from "../../contexts/lottie";
import { BgDarkWidget } from "../../widgets/bg-dark/BgDark";
import { SkinContext } from "../../contexts/skin";
import { Tutorial } from "../../widgets/tutorial/Tutorial";
import { TutorialContext } from "../../contexts/tutorial";

import style from "./AppLayout.module.scss";

export const AppLayout = () => {
  return (
    <LottieContext>
      <SoundContext>
        <UserContext>
          <PopupContext>
            <SnackbarContext>
              <LeaderboardContext>
                <QuestContext>
                  <StoreContext>
                    <TonConnect>
                      <SkinContext>
                        <TutorialContext>
                          <WebsocketsContext>
                            <GameContext>
                              <div className={style.appLayout}>
                                <BgAnimation className={style.bgAnimation} />

                                <BgDarkWidget className={style.bgDark} />

                                <MeteorCounter>
                                  <div className={style.headerContainer}>
                                    <TopBarDynamic className={style.header} />
                                  </div>
                                </MeteorCounter>

                                <VewTransition
                                  matchesLevel={2}
                                  className={style.main}
                                />

                                <NavbarWidget className={style.footer} />

                                <Animation
                                  className={style.animationContainer}
                                />
                              </div>

                              <PopupEntity />

                              <Tutorial />
                            </GameContext>
                          </WebsocketsContext>
                        </TutorialContext>
                      </SkinContext>
                    </TonConnect>
                  </StoreContext>
                </QuestContext>
              </LeaderboardContext>
            </SnackbarContext>
          </PopupContext>
        </UserContext>
      </SoundContext>
    </LottieContext>
  );
};
