import { createBrowserRouter } from "react-router";
import MainLayOuts from "../LayOuts/MainLayOuts";
import Home from "../Pages/Home/Home";



const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayOuts ,
    children: [
      {
        index: true,
        Component: Home,
      }
    ]
  },
]);

export default router;