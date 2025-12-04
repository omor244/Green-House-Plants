import { use } from "react";
import { Navigate, useLocation } from "react-router";
import AuthContext from "../Component/Context/AuthContext";
import Loading from "../Component/Loading/Loading";


const PriveteRoute = ({ children }) => {

    const { user, loading } = use(AuthContext)

    
    
    const location = useLocation()
    
   

    if (loading) {
        return <Loading></Loading>
    }


    
    if (user) {
        return children
    }

    return <Navigate state={location.pathname} to={'/login'}></Navigate>
};

export default PriveteRoute;