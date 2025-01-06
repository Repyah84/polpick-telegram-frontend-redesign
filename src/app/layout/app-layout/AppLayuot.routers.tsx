import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { PolPickPages } from "../../types/pages.enum";
import { ChestPages } from "../../pages/chests/Chests";
import { PredictPage } from "../../pages/predict/Predict";
import { SpinPage } from "../../pages/spin/Spin";
import { BuildPage } from "../../pages/build/Build";
import { EarnPage } from "../../pages/earn/Earn";
import { StorePage } from "../../pages/store/Store";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <SpinPage />,
      },
      {
        path: PolPickPages.PREDICT,
        element: <PredictPage />,
      },
      {
        path: PolPickPages.CHESTS,
        element: <ChestPages />,
      },
      {
        path: PolPickPages.BUILD,
        element: <BuildPage />,
      },
      {
        path: PolPickPages.EARN,
        element: <EarnPage />,
      },
      {
        path: PolPickPages.STORE,
        element: <StorePage />,
      },
    ],
  },
]);
