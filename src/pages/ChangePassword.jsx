import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { changePassword } from "../features/authSlice";

export default function ChangePassword() {

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { user } = useSelector((state) => state.auth);

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChangePassword = () => {

    if (newPassword !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    dispatch(
      changePassword({
        oldPassword,
        newPassword,
        token: user.token,
      })
    );

    navigate("/dashboard");
  };

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-950 to-blue-950 px-4">

      <div className="glass w-full max-w-md p-8 rounded-3xl">

        <h1 className="text-4xl text-white font-bold text-center mb-8">
          Change Password
        </h1>

        <input
          type="password"
          placeholder="Old Password"
          onChange={(e) => setOldPassword(e.target.value)}
          className="input mb-4"
        />

        <input
          type="password"
          placeholder="New Password"
          onChange={(e) => setNewPassword(e.target.value)}
          className="input mb-4"
        />

        <input
          type="password"
          placeholder="Confirm Password"
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="input mb-6"
        />

        <button
          onClick={handleChangePassword}
          className="btn btn-primary"
        >
          Update Password
        </button>

      </div>
    </div>
  );
}