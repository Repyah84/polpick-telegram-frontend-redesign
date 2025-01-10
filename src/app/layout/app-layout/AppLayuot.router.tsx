import { createBrowserRouter } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { PolPickPages } from "../../types/pages.enum";
import { ChestsPage } from "../../pages/chests/Chests";
import { PredictPage } from "../../pages/predict/Predict";
import { SpinPage } from "../../pages/spin/Spin";
import { BuildPage } from "../../pages/build/Build";
import { EarnPage } from "../../pages/earn/Earn";
import { StorePage } from "../../pages/store/Store";
import { LeaderboardPage } from "../../pages/leaderboard/Leaderboard";
import { LeaderboardCurrencyPage } from "../../pages/leaderboard-currency/LeaderboardCurrency";
import { LeaderboardReferralsPage } from "../../pages/leaderboard-referrals/LeaderboardReferrals";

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
        element: <ChestsPage />,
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
      {
        path: PolPickPages.LEADERBOARD,
        element: <LeaderboardPage />,
        children: [
          {
            index: true,
            element: <LeaderboardCurrencyPage />,
          },
          {
            path: `${PolPickPages.LEADERBOARD}/${PolPickPages.LEADERBOARD_REFERRALS}`,
            element: <LeaderboardReferralsPage />,
          },
        ],
      },
    ],
  },
]);
