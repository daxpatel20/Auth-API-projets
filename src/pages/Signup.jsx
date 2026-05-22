import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../features/authSlice";
import { useNavigate } from "react-router-dom";

export default function Signup() {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading } = useSelector((state) => state.auth);

  const [name, setName] = useState("");
  const [role, setRole] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = async () => {

    const res = await dispatch(
      registerUser({ name, email, password, role })
    );

    if (res.meta.requestStatus === "fulfilled") {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br  from-black via-gray-950 to-cyan-950 px-4">

      <div className="glass w-full max-w-md p-8 rounded-3xl">

        <h1 className="text-4xl text-white font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-gray-400 text-center mb-8">
          Signup to continue
        </p>

        <input
          type="text"
          placeholder="Enter Name"
          onChange={(e) => setName(e.target.value)}
          className="input mb-4"
        />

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
          className="input mb-4"
        />

        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="input mb-6"
        >
          <option className="text-black" value="user">User</option>
          <option className="text-black" value="admin">Admin</option>
        </select>

        <button
          onClick={handleSignup}
          className="btn btn-primary"
        >
          {loading ? "Creating..." : "Signup"}
        </button>

        <p
          onClick={() => navigate("/")}
          className="text-center text-gray-400 mt-6 cursor-pointer hover:text-cyan-400"
        >
          Already have an account? Login
        </p>

      </div>
    </div>
  );
}