import { lazy, Suspense } from "react";
import { Placeholder } from "./widgets/placeholder/Placeholder";
import { AccessEntity } from "./entities/access";

import style from "./App.module.scss";

const Router = lazy(() => import("./lazy/AppLazy"));

export const App = () => {
  return (
    <AccessEntity>
      <div className={style.app}>
        <Suspense fallback={<Placeholder className={style.placeholder} />}>
          <Router />
        </Suspense>
      </div>
    </AccessEntity>
  );
};
