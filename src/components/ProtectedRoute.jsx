import { Navigate, Outlet } from "react-router-dom"
import { useAuthContext } from "../context/AuthContext"


const ProtectedRoute = () => {
  const {currentUser} = useAuthContext()
  
  if(!currentUser){
    return <Navigate to={"/login"} replace  />
  }

  return <Outlet />
}

export default ProtectedRoute
