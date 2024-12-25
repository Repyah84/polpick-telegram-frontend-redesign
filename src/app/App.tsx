import { lazy, Suspense } from "react";

import style from "./App.module.scss";

const Router = lazy(() => import("./lazy/AppLazy"));

export const App = () => {
  return (
    <div className={style.app}>
      <Suspense fallback={<h2>Loading...</h2>}>
        <Router />
      </Suspense>
    </div>
  );
};
