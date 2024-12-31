import { PopupContext } from "../../contexts/popup";
import { SnackbarContext } from "../../contexts/snackbar";
import { SoundContext } from "../../contexts/sound";
import { NavbarWidget } from "../../widgets/nav-bar/NavBar";
import { VewTransition } from "../../widgets/view-transition/ViewTransition";

import style from "./AppLayout.module.scss";

export const AppLayout = () => {
  return (
    <SoundContext>
      <PopupContext>
        <SnackbarContext>
          <div className={`${style.appLayout}`}>
            <VewTransition className={style.main} />

            <NavbarWidget className={style.footer} />
          </div>
        </SnackbarContext>
      </PopupContext>
    </SoundContext>
  );
};
