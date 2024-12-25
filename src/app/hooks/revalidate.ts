import { useLocation, useNavigate } from "react-router-dom";

export const useRevalidate = () => {
  const location = useLocation();

  const navigate = useNavigate();

  const revalidate = () => {
    navigate(`${location.pathname}`);
  };

  return revalidate;
};
