import logoSvg from "../../../assets/img/svg/logo.svg";

import style from "./logo.module.scss";

export const LogoComponent = () => {
  return (
    <div className={style.logoComponent}>
      <img className={style.image} src={logoSvg} alt="Logo" />
    </div>
  );
};
