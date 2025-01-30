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
                      <TopBarWidget className={style.header} />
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
