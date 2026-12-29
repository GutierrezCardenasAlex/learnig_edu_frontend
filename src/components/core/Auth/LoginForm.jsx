import { useState } from "react"
import { AiOutlineEye, AiOutlineEyeInvisible } from "react-icons/ai"
import { useDispatch } from "react-redux"
import { Link, useNavigate } from "react-router-dom"

import { login } from "../../../services/operations/authAPI"

function LoginForm() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({})

  const [showPassword, setShowPassword] = useState(false)

  const { email, password } = formData;

  const handleOnChange = (e) => {
    setFormData((prevData) => ({
      ...prevData,
      [e.target.name]: e.target.value,
    }))
    setErrors((prevErrors) => ({
      ...prevErrors,
      [e.target.name]: "",
    }))
  }

  const validateForm = () => {
    const nextErrors = {}
    const emailValue = email.trim()

    if (!emailValue) {
      nextErrors.email = "Debe ingresar su correo electrónico"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue)) {
      nextErrors.email = "Ingrese un correo electrónico válido"
    }

    if (!password.trim()) {
      nextErrors.password = "Debe ingresar su contraseña"
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleOnSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return
    }

    dispatch(login(email.trim(), password, navigate))
  }

  return (
    <form
      onSubmit={handleOnSubmit}
      noValidate
      className="mt-6 flex w-full flex-col gap-y-4"
    >
      <label className="w-full">
        <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
          Correo electrónico <sup className="text-pink-200">*</sup>
        </p>
        <input
          type="email"
          name="email"
          autoComplete="email"
          aria-invalid={!!errors.email}
          value={email}
          onChange={handleOnChange}
          placeholder="Ingrese su correo electrónico"
          style={{
            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
          }}
          className="w-full rounded-[0.5rem] bg-richblack-800 p-[12px] text-richblack-5 outline-none"
        />
        {errors.email && (
          <p className="mt-1 text-xs text-pink-200">{errors.email}</p>
        )}
      </label>

      <label className="relative">
        <p className="mb-1 text-[0.875rem] leading-[1.375rem] text-richblack-5">
          Contraseña <sup className="text-pink-200">*</sup>
        </p>
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          autoComplete="current-password"
          aria-invalid={!!errors.password}
          value={password}
          onChange={handleOnChange}
          placeholder="Ingrese su contraseña"
          style={{
            boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
          }}
          className="w-full rounded-[0.5rem] bg-richblack-800 p-[12px] pr-12 text-richblack-5 outline-none"
        />
        {errors.password && (
          <p className="mt-1 text-xs text-pink-200">{errors.password}</p>
        )}
        <button type="button" aria-label={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'} title={showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute right-3 top-[38px] z-[10] cursor-pointer"
        >
          {showPassword ? (
            <AiOutlineEyeInvisible fontSize={24} fill="#AFB2BF" />
          ) : (
            <AiOutlineEye fontSize={24} fill="#AFB2BF" />
          )}
        </button>
        <Link to="/forgot-password">
          <p className="mt-1 ml-auto max-w-max text-xs text-blue-100">
            ¿Olvidaste tu contraseña?
          </p>
        </Link>
      </label>


      <button
        type="submit"
        className="mt-6 rounded-[8px] bg-yellow-50 py-[8px] px-[12px] font-medium text-richblack-900"
      >
        Iniciar sesión
      </button>
    </form>
  )
}

export default LoginForm
