import signupImg from "../assets/Images/signup.png"
import Template from "../components/core/Auth/Template"

function Signup() {
  return (
    <Template
      title="Empieza tu camino en SigZen"
      description1="Crea tu cuenta y descubre nuevas oportunidades para aprender."
      description2=""
      image={signupImg}
      formType="signup"
    />
  )
}

export default Signup
