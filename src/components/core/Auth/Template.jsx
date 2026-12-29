
import LoginForm from "./LoginForm"
import SignupForm from "./SignupForm"
import SignUpFormAdmin from "./SignUpFormAdmin";
import { Link } from 'react-router-dom';
import { FiArrowLeft, FiBookOpen } from 'react-icons/fi';
import './Auth.css';


function Template({ title, description1, description2, image, formType }) {
  // const { loading } = useSelector((state) => state.auth);

  return (
    <main className="auth-page">
      <div className="auth-layout">
        <div className="auth-form-panel">
          <Link to="/" className="auth-back"><FiArrowLeft /> Volver al inicio</Link>
          <p className="auth-eyebrow">{formType.includes('admin') ? 'ADMINISTRACIÓN' : 'TU ESPACIO DE APRENDIZAJE'}</p>
          <h1 className="text-[1.875rem] font-semibold leading-[2.375rem] text-richblack-5">
            {title}
          </h1>
          <p className="mt-4 text-[1.125rem] leading-[1.625rem]">
            <span className="text-richblack-100">{description1}</span>{" "}
            <span className="font-edu-sa font-bold italic text-blue-100">
              {description2}
            </span>
          </p>

          {/* {formType === "signup" ? <SignupForm /> : <LoginForm />} */}
          {formType === "signup" ? (
            <SignupForm />
          ) : formType === "signup-admin" ? (
            <SignUpFormAdmin />
          ) : (
            <LoginForm />
          )}
          <p className="auth-switch">
            {formType.startsWith('signup') ? '¿Ya tienes una cuenta? ' : '¿Primera vez en SigZen? '}
            <Link to={formType.startsWith('signup') ? (formType.includes('admin') ? '/login-admin' : '/login') : (formType.includes('admin') ? '/signup-admin' : '/signup')}>
              {formType.startsWith('signup') ? 'Inicia sesión' : 'Crea tu cuenta'}
            </Link>
          </p>
        </div>


        <aside className="auth-visual">
          <div className="auth-visual-heading"><FiBookOpen /><span>Academia SigZen</span></div>
          <img
            src={image}
            alt=""
            className="auth-illustration"
          />
          <div className="auth-visual-copy"><h2>Un paso más cerca<br />de tu próxima meta.</h2><p>Aprende, practica y continúa creciendo a tu ritmo.</p></div>
        </aside>
      </div>
    </main>
  )
}

export default Template
