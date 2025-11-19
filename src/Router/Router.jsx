import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from "../Pages/Home/Home";
import Layout from "./Layout";
import AddProducts from "../Components/AddProduct/AddProducts";
import UpdateProducts from "../Components/UpdateProducts/UpdateProducts";
import Guitar from "../Components/Instruments/Guitar";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout></Layout>,
    errorElement: <h1>Page is Not Found</h1>,
    children:[
        {
            path:"/",
            element:<Home></Home>
        },
        {
          path:"/addProducts",
          element:<AddProducts></AddProducts>
        },
        {
          path:"/updateProducts",
          element:<UpdateProducts></UpdateProducts>
        },
        {
          path:"/guitar",
          element:<Guitar></Guitar>
        }
    ]
  },
]);

export default router;