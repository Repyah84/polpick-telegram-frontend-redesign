import { PopupContext } from "../../contexts/popup";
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
import { TonConnect } from "../../entities/ton";
import { WebsocketsContext } from "../../contexts/websockets";
import { Animation } from "../../widgets/animation/Animation";
import { GameContext } from "../../contexts/games";
import { LottieContext } from "../../contexts/lottie";
import { BgDarkWidget } from "../../widgets/bg-dark/BgDark";
import { Tutorial } from "../../widgets/tutorial/Tutorial";
import { TutorialContext } from "../../contexts/tutorial";
import { VisibilityContextProvider } from "../../providers/visibility";
import { Visible } from "../../entities/visible";
import { SkinContextProvider } from "../../providers/skin";
import { ViewportContext } from "../../contexts/viewport";

import style from "./AppLayout.module.scss";

export const AppLayout = () => {
  return (
    <VisibilityContextProvider>
      <LottieContext>
        <SoundContext>
          <UserContext>
            <ViewportContext>
              <SkinContextProvider>
                <PopupContext>
                  <LeaderboardContext>
                    <QuestContext>
                      <StoreContext>
                        <TonConnect>
                          <TutorialContext>
                            <WebsocketsContext>
                              <GameContext>
                                <Visible>
                                  <Tutorial />

                                  <div className={style.appLayout}>
                                    <BgDarkWidget className={style.bgDark} />

                                    <MeteorCounter>
                                      <TopBarDynamic className={style.header} />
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
                                </Visible>
                              </GameContext>
                            </WebsocketsContext>
                          </TutorialContext>
                        </TonConnect>
                      </StoreContext>
                    </QuestContext>
                  </LeaderboardContext>
                </PopupContext>
              </SkinContextProvider>
            </ViewportContext>
          </UserContext>
        </SoundContext>
      </LottieContext>
    </VisibilityContextProvider>
  );
};
