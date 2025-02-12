import { useNavigate, useLocation } from "react-router-dom";
import { useGames } from "./games";

export const useMainNavigation = () => {
  const location = useLocation();

  const navigate = useNavigate();

  const { gameIsRun } = useGames();

  const navigation =
    (link: string | undefined) =>
    (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
      e.preventDefault();

      if (
        link === undefined ||
        location.pathname === link ||
        gameIsRun !== null
      ) {
        return;
      }

      navigate(link);
    };

  return { location, navigation, navigate };
};
