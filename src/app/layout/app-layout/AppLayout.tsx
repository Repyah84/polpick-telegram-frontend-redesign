import { PopupContext } from "../../contexts/popup";
import { SnackbarContext } from "../../contexts/snackbar";
import { SoundContext } from "../../contexts/sound";
import { NavbarWidget } from "../../widgets/nav-bar/NavBar";
import { TopBarWidget } from "../../widgets/top-bar/TopBar";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { PopupEntity } from "../../entities/popup";
import { LeaderboardContext } from "../../contexts/leaderboard";
import { StoreContext } from "../../contexts/store";
import { QuestContext } from "../../contexts/quest";
import { MeteorWidget } from "../../widgets/top-bar/ui/meteor/Meteor";
// import { RocketWidget } from "../../widgets/top-bar/ui/rocket/Rocket";
import { Energy } from "../../widgets/top-bar/ui/energy/Energy";

import style from "./AppLayout.module.scss";

export const AppLayout = () => {
  return (
    <SoundContext>
      <PopupContext>
        <SnackbarContext>
          <LeaderboardContext>
            <QuestContext>
              <StoreContext>
                <>
                  <div className={style.appLayout}>
                    <div className={style.headerContainer}>
                      <TopBarWidget
                        topBarPrefix={
                          <MeteorWidget
                            currencyAmount={1000}
                            currencyPerHour={0.004}
                          />
                        }
                        topBarPostFix={
                          <Energy
                            time={6000000}
                            currentEnergy={10}
                            maxEnergy={20}
                          />
                        }
                        className={style.header}
                      />
                    </div>

                    <VewTransition matchesLevel={2} className={style.main} />

                    <NavbarWidget className={style.footer} />
                  </div>

                  <PopupEntity />
                </>
              </StoreContext>
            </QuestContext>
          </LeaderboardContext>
        </SnackbarContext>
      </PopupContext>
    </SoundContext>
  );
};
