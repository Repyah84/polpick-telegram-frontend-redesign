import { lazy, Suspense } from "react";
import { Placeholder } from "./widgets/placeholder/Placeholder";

import style from "./App.module.scss";

const Router = lazy(() => import("./lazy/AppLazy"));

export const App = () => {
  return (
    <div className={style.app}>
      {/* <Placeholder className={style.placeholder} /> */}

      <Suspense fallback={<Placeholder className={style.placeholder} />}>
        <Router />
      </Suspense>
    </div>
  );
};
