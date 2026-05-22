import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { FiLock } from "react-icons/fi";

export default function Dashboard() {

  const { user, isAuthenticated } = useSelector(
    (state) => state.auth
  );



  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/");
    }
  }, [isAuthenticated]);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-950 to-cyan-950 text-white p-8">

      <div className="flex justify-between items-center mb-10">

        <div>
          <h1 className="text-4xl font-bold">
            Welcome {user?.name}
          </h1>

        </div>

        <div className="flex gap-4">

          <button
            onClick={() => navigate("/change-password")}
            className="glass px-5 py-3 rounded-xl flex items-center gap-2 hover:scale-105 transition"
          >
            <FiLock />
            Change Password
          </button>

          <button
            onClick={handleLogout}
            className="bg-red-500 hover:bg-red-400 px-5 py-3 rounded-xl"
          >
            Logout
          </button>

        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="glass p-8 rounded-3xl">
          <h2 className="text-gray-400">
            Total Orders
          </h2>

          <h1 className="text-5xl font-bold mt-4">
            12
          </h1>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h2 className="text-gray-400">
            Wishlist
          </h2>

          <h1 className="text-5xl font-bold mt-4">
            05
          </h1>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h2 className="text-gray-400">
            Revenue
          </h2>

          <h1 className="text-5xl font-bold mt-4">
            ₹50K
          </h1>
        </div>

      </div>

      <div className="glass rounded-3xl p-8 mt-8">

        <h2 className="text-2xl font-bold mb-6">
          Account Details
        </h2>

        <div className="space-y-4 text-gray-300">

          <p>
            Name : {user?.name}
          </p>

          <p>
            Email : {user?.email}
          </p>

          <p>
            Role : {user?.role}
          </p>

        </div>

      </div>

    </div>
  );
}