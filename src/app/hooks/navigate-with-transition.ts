// import { flushSync } from "react-dom";
import { useNavigate, useLocation } from "react-router-dom";

export const useNavigateWithTransition = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigationWithTransition =
    (link: string | undefined) =>
    (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
      e.preventDefault();

      if (link === undefined || location.pathname === link) {
        return;
      }

      navigate(link);
    };

  return { navigationWithTransition, location, navigate };
};
