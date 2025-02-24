import { RouteObject } from "react-router-dom";
import { AppLayout } from "./AppLayout";
import { PolPickPages } from "../../types/pages.enum";
import { ChestsPage } from "../../pages/chests/Chests";
import { PredictPage } from "../../pages/predict/Predict";
import { SpinPage } from "../../pages/spin/Spin";
import { EarnPage } from "../../pages/earn/Earn";
import { StorePage } from "../../pages/store/Store";
import { LeaderboardPage } from "../../pages/leaderboard/Leaderboard";
import { LeaderboardCurrencyPage } from "../../pages/leaderboard-currency/LeaderboardCurrency";
import { LeaderboardReferralsPage } from "../../pages/leaderboard-referrals/LeaderboardReferrals";
import { FriendsPage } from "../../pages/friends/Friends";
import { ChestOpen } from "../../pages/chest-open/ChestOpen";
import { EarnLuckyPage } from "../../pages/earn-lucky/EarnLucky";
import { EarnDaily } from "../../pages/earn-daily/EarnDaily";
import { ChestPage } from "../../pages/chest/Chest";
import { StoreItemsPage } from "../../pages/store-items/StoreItems";
import { PolpickPageParams } from "../../types/pages-params.enum";
import { WalletPage } from "../../pages/wallet/Wallet";
import { BuildPage } from "../../pages/build/Build";
import { BuildLevelUpPage } from "../../pages/build-level-up/BuildLevelUp";
import { BuildUpgradePage } from "../../pages/build-upgrade/BuildUpgrade";
import { Boosters } from "../../pages/boosters/Boosters";
import { BoostersPermanentPage } from "../../pages/boosters-permanent/BoostersPermanent";
import { BoostersTemporaryPage } from "../../pages/boosters-temporary/BoostersTemporary";

export const routes: RouteObject[] = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: PolPickPages.CHESTS,
        element: <ChestsPage />,
      },
      {
        path: PolPickPages.EARN,
        element: <EarnPage />,
        children: [
          {
            path: PolPickPages.EARN_DAILY,
            element: <EarnDaily />,
          },
          {
            index: true,
            element: <EarnLuckyPage />,
          },
        ],
      },
      {
        path: PolPickPages.PREDICT,
        element: <PredictPage />,
      },
      {
        index: true,
        element: <SpinPage />,
      },
      {
        path: PolPickPages.BUILD,
        element: <BuildPage />,
        children: [
          {
            path: PolPickPages.BUILD_UPGRADE,
            element: <BuildUpgradePage />,
          },
          {
            path: PolPickPages.BUILD_LEVEL_UP,
            element: <BuildLevelUpPage />,
          },
        ],
      },
      {
        path: PolPickPages.FRIENDS,
        element: <FriendsPage />,
      },
      {
        path: PolPickPages.STORE,
        element: <StorePage />,
        children: [
          {
            index: true,
            element: <StoreItemsPage />,
          },
          {
            path: `${PolPickPages.STORE_ITEMS}/:${PolpickPageParams.STORE_CATEGORY}`,
            element: <StoreItemsPage />,
          },
        ],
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
            path: PolPickPages.LEADERBOARD_REFERRALS,
            element: <LeaderboardReferralsPage />,
          },
        ],
      },
      {
        path: `${PolPickPages.CHEST}/:${PolpickPageParams.CHEST_TYPE}`,
        element: <ChestPage />,
      },
      {
        path: PolPickPages.BOOSTERS,
        element: <Boosters />,
        children: [
          {
            index: true,
            element: <BoostersTemporaryPage />,
          },
          {
            path: PolPickPages.BOOSTERS_PERMANENT,
            element: <BoostersPermanentPage />,
          },
        ],
      },
      {
        path: `${PolPickPages.CHEST_OPEN}`,
        element: <ChestOpen />,
      },
      {
        path: PolPickPages.WALLET,
        element: <WalletPage />,
      },
    ],
  },
];
