import { createBrowserRouter } from "react-router";
import MainLayOut from "../Component/LayOut/MainLayOut";
import Home from "../Pages/Home";
import Plants from "../Pages/Plants";
import MyProfile from "../Pages/MyProfile";
import axios from "axios";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import PriveteRoute from "../Protacte/PriveteRoute";
import Details from "../Pages/Details";
import Loading from "../Component/Loading/Loading";
import Errorpage from "../Component/Error/Errorpage";
import ContactUs from "../Component/ContextUs/ContactUs";


const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayOut></MainLayOut>,
        hydrateFallbackElement: <Loading></Loading>,
        errorElement: <Errorpage></Errorpage> ,
        children: [
            {
                index: true, 
                element: <Home></Home>,
                loader: () => axios('/trip.json')
            },
            {
                path: '/plants',
                element: <Plants></Plants>
            },
            {
                path: '/Contact-Us',
                element: <ContactUs/>
            },
            {
                path: '/profile',
                element: <PriveteRoute>
                    <MyProfile></MyProfile>
                </PriveteRoute>
            },
            {
                path: '/details/:id',
                element: <Details></Details>
            }
        ]
        
    },
    {
        path: '/login',
        element: <Login></Login>
    },
    {
        path: '/register',
        element: <Register></Register>
    }
]);

export default router