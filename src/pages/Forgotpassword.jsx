import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { forgotPassword, resetPassword } from "../features/authSlice";

export default function ForgotPassword() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, emailVerify } = useSelector(
    (state) => state.auth
  );

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [error, setError] = useState("");

  const handleSendOtp = async () => {

    const res = await dispatch(
      forgotPassword({ email })
    );

    if (res.meta.requestStatus === "rejected") {
      setError("Invalid Email");
    } else {
      setError("");
    }
  };

  const handleResetPassword = async () => {

    const res = await dispatch(
      resetPassword({
        email,
        otp,
        newPassword,
      })
    );

    if (res.meta.requestStatus === "fulfilled") {
      navigate("/");
    } else {
      setError("Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-cyan-950 px-4">

      <div className="glass w-full max-w-md p-8 rounded-3xl">

        <h1 className="text-4xl text-white font-bold text-center mb-2">
          Forgot Password
        </h1>

        <p className="text-center text-gray-400 mb-6">
          Reset your password
        </p>

        {
          error && (
            <p className="text-red-400 text-center mb-4">
              {error}
            </p>
          )
        }

        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="input mb-4"
        />

        {
          !emailVerify && (
            <button
              onClick={handleSendOtp}
              className="btn btn-primary mb-4"
            >
              {loading ? "Sending..." : "Send OTP"}
            </button>
          )
        }

        {
          emailVerify && (
            <>
              <input
                type="text"
                placeholder="Enter OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                className="input mb-4"
              />

              <input
                type="password"
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                className="input mb-4"
              />

              <button
                onClick={handleResetPassword}
                className="btn btn-primary"
              >
                {loading ? "Resetting..." : "Reset Password"}
              </button>
            </>
          )
        }

        <p
          onClick={() => navigate("/")}
          className="text-center text-gray-400 mt-6 cursor-pointer hover:text-cyan-400"
        >
          Back to Login
        </p>

      </div>
    </div>
  );
}