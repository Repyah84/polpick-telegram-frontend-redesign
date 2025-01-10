import { RouterProvider } from "react-router-dom";
import { router } from "../layout/app-layout/AppLayuot.router";

const AppLayoutLAzy = () => {
  return <RouterProvider router={router} />;
};

export default AppLayoutLAzy;
