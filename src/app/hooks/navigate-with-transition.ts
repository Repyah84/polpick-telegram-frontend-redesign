import { flushSync } from "react-dom";
import { useNavigate, useLocation } from "react-router-dom";

export const useNavigateWithTransition = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const navigationWithTransition =
    (link: string) => (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
      e.preventDefault();

      if (location.pathname === link) {
        return;
      }

      if (document.startViewTransition === undefined) {
        navigate(link);

        return;
      }

      document.startViewTransition(() => {
        flushSync(() => {
          navigate(link);
        });
      });
    };

  return { navigationWithTransition, location, navigate };
};
