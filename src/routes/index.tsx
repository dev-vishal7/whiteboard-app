import { createBrowserRouter } from "react-router-dom";
import WhiteBoard from "../features/whiteboard";

export const routes = createBrowserRouter([
  {
    path: "/",
    element: <WhiteBoard />,
  },
]);
