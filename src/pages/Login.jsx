import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await dispatch(loginUser({ email, password }));

    if (res.meta.requestStatus === "fulfilled") {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-cyan-950 px-4">

      <div className="glass w-full max-w-md p-8 rounded-3xl shadow-2xl">

        <h1 className="text-4xl font-bold text-white text-center mb-2">
          Welcome Back
        </h1>

        <p className="text-center text-gray-400 mb-8">
          Login to continue
        </p>

        <input
          type="email"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
          className="input mb-4"
        />

        <input
          type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
          className="input mb-3"
        />

        <p
          onClick={() => navigate("/forgot-password")}
          className="text-cyan-400 text-sm text-right cursor-pointer mb-6 hover:underline"
        >
          Forgot Password?
        </p>

        <button
          onClick={handleLogin}
          className="btn btn-primary"
        >
          {loading ? "Loading..." : "Login"}
        </button>

        <p
          onClick={() => navigate("/signup")}
          className="text-center text-gray-400 mt-6 cursor-pointer hover:text-cyan-400"
        >
          Don’t have an account? Signup
        </p>

      </div>
    </div>
  );
}