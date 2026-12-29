import loginImg from "../assets/Images/login.png"
import Template from "../components/core/Auth/Template"

function Login() {
  return (
    <Template
      title="Bienvenido de nuevo a SigZen"
      description1="Entra a tu cuenta y continúa donde lo dejaste."
      description2=""
      image={loginImg}
      formType="login"
    />
  )
}

export default Login
