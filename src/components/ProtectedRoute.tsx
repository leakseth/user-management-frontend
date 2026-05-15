import { Navigate, Outlet } from "react-router";
import { tokenStorage } from "../utils/token"

const ProtectedRoute = () => {
    const isAuthenticated = tokenStorage.hasToken();
    if(!isAuthenticated){
        return <Navigate to="/login"/>;
    }
    return <Outlet/>
};
export default ProtectedRoute;