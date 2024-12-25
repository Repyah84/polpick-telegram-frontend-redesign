import { createContext, memo, ReactNode, useState } from "react";

export type SnackbarType = "success" | "error";

export interface Snackbar {
  readonly type: SnackbarType | null;
  readonly title?: string;
  readonly additionalTitle?: string;
  readonly action?: (value?: unknown) => Promise<unknown>;
}

export interface ContextState {
  snackbar: Snackbar | null;
  setSnackbar: React.Dispatch<React.SetStateAction<Snackbar | null>>;
}

export const SnackbarStateContext = createContext<ContextState | null>(null);

export const SnackbarContext = memo(({ children }: { children: ReactNode }) => {
  const [snackbar, setSnackbar] = useState<Snackbar | null>(null);

  return (
    <SnackbarStateContext.Provider
      value={{
        snackbar,
        setSnackbar,
      }}
    >
      {children}
    </SnackbarStateContext.Provider>
  );
});
