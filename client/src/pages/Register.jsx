import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("waiter");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/register", { username, password, role });
      alert("Registration successful!");
      navigate("/");
    } catch {
      setError("Error registering user");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen  bg-[url(https://images.pexels.com/photos/8738013/pexels-photo-8738013.jpeg)]  bg-no-repeat bg-cover">
      <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-md   shadow-lg p-7 rounded-4xl w-80">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-800">
          Register
        </h2>

        <form onSubmit={handleRegister} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-black placeholder-black/70 outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300 hover:scale-105"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-black placeholder-black/70 outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300 hover:scale-105"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full p-3 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-black placeholder-black/70 outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300 hover:scale-105"
          >
            <option value="waiter" className="text-blue-800 ">Waiter</option>
            <option value="billing" className="text-blue-800">Billing</option>
          </select>

          {error && <p className="text-red-500 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
          >
            Register
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Already have an account?{" "}
          <span
            className="text-blue-800 hover:underline cursor-pointer"
            onClick={() => navigate("/")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
