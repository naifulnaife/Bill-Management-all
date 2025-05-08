import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import Bills from "../pages/Bills/Bills";
import BillDetails from "../pages/Bills/BillDetails";
import Profile from "../pages/Profile/Profile";
import UpdateProfile from "../pages/Profile/UpdateProfile";
import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";
import NotFound from "../pages/NotFound";
import PrivateRoute from "../components/PrivateRoute";
import AuthLayout from "../layouts/AuthLayout";
import BannerFront from "../pages/Home/BannerFront";
import BannerSlider from "../pages/Home/BannerSlider";



const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/bills", element: <PrivateRoute><Bills /></PrivateRoute> },
      { path: "/bills/:id", element: <PrivateRoute><BillDetails /></PrivateRoute> },
      {
        path: "/profile",
        element: <PrivateRoute><Profile /></PrivateRoute>,
      },
      {
        path:"/bannerSlider",
        element:<BannerSlider></BannerSlider>
      },
      {
        path: "/banner",
        element:<BannerFront></BannerFront>,
      },
      // {
      //   path: "/blogs",
        
      //   loader:()=>fetch('/blogData.json'),
      //   element: <PrivateRoute><Blog></Blog></PrivateRoute>,
      //   // hydrateFallbackElement:<p className='text-center pt-50 text-5xl'>.....</p>
      // },
      {
        path: "/profile/update",
        element: <PrivateRoute><UpdateProfile /></PrivateRoute>,
      },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
      { path: "*", element: <NotFound /> },
    ],
  },

  {
    path:"/auth",
    element: <AuthLayout></AuthLayout>,
    children:[
        {
            path:"/auth/login",
            element:<Login></Login>
        },
        {
            path:"/auth/register",
            element:<Register></Register>
        },
    ]
}

]);

export default router;
