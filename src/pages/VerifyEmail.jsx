import { useEffect, useState } from "react";
import OtpInput from "react-otp-input";
import { Link } from "react-router-dom";
import { BiArrowBack } from "react-icons/bi";
import { RxCountdownTimer } from "react-icons/rx";
import { useDispatch, useSelector } from "react-redux";
import { sendOtp, signUp } from "../services/operations/authAPI";
import { useNavigate } from "react-router-dom";
import Loading from './../components/common/Loading';
import { toast } from "react-hot-toast";

const OTP_DURATION = 120;

function VerifyEmail() {
  const [otp, setOtp] = useState("");
  const [otpError, setOtpError] = useState("");
  const [timeLeft, setTimeLeft] = useState(OTP_DURATION);
  const [timerKey, setTimerKey] = useState(0);
  const { signupData, loading } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // Only allow access of this route when user has filled the signup form
    if (!signupData) {
      navigate("/signup");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!signupData) {
      return undefined;
    }

    setTimeLeft(OTP_DURATION);
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          return 0;
        }

        return prevTime - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [signupData, timerKey]);

  const formattedTime = `${String(Math.floor(timeLeft / 60)).padStart(2, "0")}:${String(timeLeft % 60).padStart(2, "0")}`;

  const handleOtpChange = (value) => {
    setOtp(value.replace(/\D/g, "").slice(0, 6));
    setOtpError("");
  };

  const handleVerifyAndSignup = async (e) => {
    e.preventDefault();

    if (!signupData) {
      toast.error("Faltan datos de registro. Vuelva a registrarse.");
      navigate("/signup");
      return;
    }

    if (timeLeft <= 0) {
      setOtpError("El código expiró. Reenvíe un nuevo código para continuar.");
      return;
    }

    if (!otp.trim()) {
      setOtpError("Debe ingresar el código de verificación.");
      return;
    }

    if (otp.length !== 6) {
      setOtpError("El código debe tener 6 números.");
      return;
    }

    const { accountType, firstName, lastName, email, password, confirmPassword, } = signupData;

    const success = await dispatch(signUp(accountType, firstName, lastName, email, password, confirmPassword, otp, navigate));

    if (!success) {
      setOtpError("Código incorrecto o datos inválidos. Revise el número e inténtelo nuevamente.");
    }
  };

  const handleResendOtp = async () => {
    if (!signupData?.email) {
      toast.error("Faltan datos de registro. Vuelva a registrarse.");
      navigate("/signup");
      return;
    }

    const sent = await dispatch(sendOtp(signupData.email, navigate));

    if (sent) {
      setOtp("");
      setOtpError("");
      setTimeLeft(OTP_DURATION);
      setTimerKey((prevKey) => prevKey + 1);
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] grid place-items-center">
      {
        loading ? <Loading />
          :
          (
            <div className="max-w-[500px] p-4 lg:p-8">
              <h1 className="text-richblack-5 font-semibold text-[1.875rem] leading-[2.375rem]">Verificar correo electrónico</h1>

              <p className="text-[1.125rem] leading-[1.625rem] my-4 text-richblack-100">
                Se te ha enviado un código de verificación. Introdúcelo a continuación.
              </p>
              <div className={`mb-4 flex items-center gap-x-2 rounded-md border px-3 py-2 text-sm ${timeLeft > 0 ? "border-richblack-700 text-richblack-100" : "border-pink-200 text-pink-200"}`}>
                <RxCountdownTimer />
                <span>Tiempo para verificar: {formattedTime}</span>
              </div>

              <form onSubmit={handleVerifyAndSignup} noValidate>
                <OtpInput
                  value={otp}
                  onChange={handleOtpChange}
                  numInputs={6}
                  renderInput={(props) => (
                    <input
                      {...props}
                      placeholder="-"
                      style={{
                        boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.18)",
                      }}
                      className="w-[48px] lg:w-[60px] border-0 bg-richblack-800 rounded-[0.5rem] text-richblack-5 aspect-square text-center focus:border-0 focus:outline-2 focus:outline-yellow-50"
                    />
                  )}
                  containerStyle={{
                    justifyContent: "space-between",
                    gap: "0 6px",
                  }}
                />
                {otpError && (
                  <p className="mt-3 text-sm text-pink-200">{otpError}</p>
                )}

                <button
                  type="submit"
                  disabled={timeLeft <= 0}
                  className={`w-full py-[12px] px-[12px] rounded-[8px] mt-6 font-medium text-richblack-900 ${timeLeft <= 0 ? "cursor-not-allowed bg-richblack-500" : "bg-yellow-50"}`}
                >
                  Verificar Correo
                </button>
              </form>

              <div className="mt-6 flex items-center justify-between">
                <Link to="/signup">
                  <p className="text-richblack-5 flex items-center gap-x-2">
                    <BiArrowBack /> Volver a Registrar
                  </p>
                </Link>

                <button
                  className="flex items-center text-blue-100 gap-x-2"
                  type="button"
                  onClick={handleResendOtp}
                >
                  <RxCountdownTimer />
                  Reenviar
                </button>
              </div>
            </div>
          )}
    </div>
  );
}

export default VerifyEmail;
