import { useState } from "react"
import Register from "../../components/Register"
import Login from "../../components/Login"

const AuthPage = () => {
  const [haveAccount, setHaveAccount] = useState(false)
  return (
    <div className="w-[80%] m-auto pb-40">
      {!haveAccount ? <Register setHaveAccount={setHaveAccount} /> : <Login setHaveAccount={setHaveAccount} />}
    </div>
  )
}

export default AuthPage
