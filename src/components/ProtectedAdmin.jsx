import { Navigate, Outlet } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext"
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../services/firebase";

const ADMIN_EMAIL = ["admin101@gmail.com"]
const ProtectedAdmin = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true);

    useEffect(()=> {
      const unsubscribe = onAuthStateChanged(auth, (user)=> {
        setUser(user);
        setLoading(false)
      });
      return ()=> unsubscribe()
    }, [])

    if(loading) return <p>loading...</p>
  if(!user || !ADMIN_EMAIL.includes(user.email.toLowerCase())){
    return <Navigate to={"/admin/login"}/>
  }
  return <Outlet />
}

export default ProtectedAdmin
