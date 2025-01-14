import { RouterProvider } from "react-router-dom";

import { createBrowserRouter } from "react-router-dom";
import { routes } from "../layout/app-layout/AppLayout.routes";

const AppLayoutLazy = () => {
  return <RouterProvider router={createBrowserRouter(routes)} />;
};

export default AppLayoutLazy;
