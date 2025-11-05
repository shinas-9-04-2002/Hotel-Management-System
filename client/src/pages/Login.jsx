import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { username, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);
      if (res.data.role === "waiter") navigate("/waiter");
      else navigate("/billing");
    } catch {
      setError("Invalid username or password");
    }
  };

  return (
    <div className="flex justify-center items-center h-screen  bg-[url(https://images.pexels.com/photos/8738013/pexels-photo-8738013.jpeg)]  bg-no-repeat bg-cover">
      <div className="bg-[rgba(255,255,255,0.4)] backdrop-blur-md   shadow-lg p-7 rounded-4xl w-80">
        <h2 className="text-2xl font-bold text-center mb-6 text-blue-800">Login</h2>

        <form onSubmit={handleLogin} className="space-y-4">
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
          {error && <p className="text-red-600  text-md">{error}</p>}

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-gradient-to-r from-blue-800 to-indigo-600 text-white font-semibold shadow-md hover:scale-105 active:scale-95 transition-transform duration-300"
          >
            Login
          </button>
        </form>

        <p className="text-center text-sm mt-4">
          Don’t have an account?{" "}
          <span
            className="text-blue-800 hover:underline cursor-pointer active:scale-95 "
            onClick={() => navigate("/register")}
          >
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
