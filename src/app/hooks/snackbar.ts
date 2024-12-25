import { useContext } from "react";
import { Snackbar, SnackbarStateContext } from "../contexts/snackbar";

export const useSnackbar = () => {
  const snackbarContext = useContext(SnackbarStateContext);

  if (!snackbarContext) {
    throw new Error(
      "SnackbarStateContext must be used within a PopupContext provider"
    );
  }

  const { snackbar, setSnackbar } = snackbarContext;

  const open = (value: Snackbar) => {
    setSnackbar(value);
  };

  const close = () => {
    setSnackbar((snackbar) => ({ ...snackbar, type: null }));
  };

  return { snackbar, open, close };
};
