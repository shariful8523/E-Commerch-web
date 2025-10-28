import { createBrowserRouter } from "react-router";
import MainLayOuts from "../LayOuts/MainLayOuts";



const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayOuts/>,
    children: [
        {

        }
    ]
  },
]);

export default router;