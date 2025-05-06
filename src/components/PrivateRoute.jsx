import { Navigate, useLocation } from "react-router-dom";

import { AuthContext } from "../provider/AuthProvider";
import { use } from "react";

const PrivateRoute = ({ children }) => {
  const { user,loading } = use(AuthContext);
  const location = useLocation();

  if(loading){
    return <div className="min-h-screen flex justify-center items-center"><span className="loading loading-bars loading-xl"></span></div>
  }

  if (!user) {
    return <Navigate to="/auth/login" state={{ from: location }} replace />;
  }

  return children;
};

export default PrivateRoute;
