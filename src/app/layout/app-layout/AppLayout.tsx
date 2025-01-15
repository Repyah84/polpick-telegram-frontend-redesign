import { PopupContext } from "../../contexts/popup";
import { SnackbarContext } from "../../contexts/snackbar";
import { SoundContext } from "../../contexts/sound";
import { NavbarWidget } from "../../widgets/nav-bar/NavBar";
import { TopBarWidget } from "../../widgets/top-bar/TopBar";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";
import { PopupEntity } from "../../entities/popup";
import { LeaderboardContext } from "../../contexts/leaderboard";

import style from "./AppLayout.module.scss";

export const AppLayout = () => {
  return (
    <SoundContext>
      <PopupContext>
        <SnackbarContext>
          <>
            <div className={style.appLayout}>
              <div className={style.headerContainer}>
                <TopBarWidget className={style.header} />
              </div>

              <LeaderboardContext>
                <VewTransition matchesLevel={2} className={style.main} />
              </LeaderboardContext>

              <NavbarWidget className={style.footer} />
            </div>

            <PopupEntity />
          </>
        </SnackbarContext>
      </PopupContext>
    </SoundContext>
  );
};
