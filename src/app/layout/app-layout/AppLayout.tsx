import { Outlet } from "react-router-dom";
import { PopupContext } from "../../contexts/popup";
import { SnackbarContext } from "../../contexts/snackbar";
import { SoundContext } from "../../contexts/sound";
import { NavbarWidget } from "../../widgets/nav-bar/NavBar";

import style from "./AppLayout.module.scss";

export const AppLayout = () => {
  return (
    <SoundContext>
      <PopupContext>
        <SnackbarContext>
          <div className={style.appLayout}>
            <div className={style.main}>
              <Outlet />
            </div>

            <NavbarWidget />
          </div>
        </SnackbarContext>
      </PopupContext>
    </SoundContext>
  );
};
