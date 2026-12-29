import { useState } from "react"
import { useNavigate } from "react-router-dom"

import loginAdminImg from "../../assets/Images/loginAdmin.jpg"
import Template from "../../components/core/Auth/Template"

function LoginAdmin() {
  const navigate = useNavigate()

  const [password, setPassword] = useState("")
  const [attempts, setAttempts] = useState(0)
  const [access, setAccess] = useState(false)
  const [error, setError] = useState("")

  const realPassword = "12345" // 🔒 Puedes cambiarlo luego

  const handleAccess = (e) => {
    e.preventDefault()
    if (!password.trim()) { setError('Ingresa la contraseña de acceso.'); return }

    if (password === realPassword) {
      setAccess(true)
    } else {
      const newAttempts = attempts + 1
      setAttempts(newAttempts)

      if (newAttempts >= 3) {
        navigate("/") // ❌ Falló 3 veces → redirige
      } else {
        setError(`Contraseña incorrecta. Intentos restantes: ${3 - newAttempts}`)
      }
    }
  }

  // ----------------------------------
  // 🔐 Pantalla previa de contraseña
  // ----------------------------------
  if (!access) {
    return (
      <main className="auth-page">
        <div className="auth-form-panel auth-gate">
        <p className="auth-eyebrow">ACADEMIA SIGZEN · ADMINISTRACIÓN</p>
        <form
          onSubmit={handleAccess}
          noValidate
        >
          <h1>Acceso de administrador</h1>
          <p className="text-sm text-gray-600 mb-4">
            Ingresa la contraseña para continuar
          </p>

          <label htmlFor="admin-access">Contraseña de acceso</label>
          <input
            id="admin-access"
            autoComplete="current-password"
            aria-invalid={!!error}
            aria-describedby={error ? 'admin-access-error' : undefined}
            type="password"
            placeholder="Contraseña"
            className="border w-full p-2 rounded mb-4"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError('') }}
          />
          {error && <p id="admin-access-error" role="alert" className="text-pink-200 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded"
          >
            Acceder
          </button>

          <p className="text-xs mt-3 text-gray-500">
            Intentos restantes: {3 - attempts}
          </p>
        </form>
        </div>
      </main>
    )
  }

  // ----------------------------------
  // ✔️ Si la contraseña es correcta → mostrar componente
  // ----------------------------------
  return (
    <Template
      title="Bienvenido Administrador"
      description1="Establece y gestiona la plataforma educativa."
      description2="Listo para administrar el aprendizaje."
      image={loginAdminImg}
      formType="login-admin"
    />
  )
}

export default LoginAdmin
