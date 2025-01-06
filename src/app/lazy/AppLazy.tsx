import { RouterProvider } from "react-router-dom";
import { router } from "../layout/app-layout/AppLayuot.routers";

const AppLayoutLAzy = () => {
  return <RouterProvider router={router} />;
};

export default AppLayoutLAzy;
