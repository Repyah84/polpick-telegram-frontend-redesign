import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { PolPickPages } from "../../types/pages.enum";
import { EarnPage } from "../../pages/earn/Earn";
import { WinPage } from "../../pages/win/Win";
import { ChestsPage } from "../../pages/chests/Chests";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: PolPickPages.EARN,
        index: true,
        element: <EarnPage />,
      },
      {
        path: PolPickPages.WIN,
        element: <WinPage />,
      },
      {
        path: PolPickPages.CHEST,
        element: <ChestsPage />,
      },
    ],
  },
]);
