import signupImg from "../../assets/Images/signup.png"
import Template from "../../components/core/Auth/Template"

function SignUpAdmin() {
  return (
    <Template
      title="Registro de administrador"
      description1="Completa tus datos para solicitar una cuenta de administración."
      description2=""
      image={signupImg}
      formType="signup-admin"
    />
  )
}

export default SignUpAdmin
