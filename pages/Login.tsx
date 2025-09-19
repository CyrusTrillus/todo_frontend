import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import type { AuthState } from "../src/store/useAuthStore";
import { useAuthStore } from "../src/store/useAuthStore";

export default function Login() {
  const login = useAuthStore((state: AuthState) => state.login);
  const loading = useAuthStore((state: AuthState) => state.loading);
  const error = useAuthStore((state: AuthState) => state.error);
  const isAuthenticated = useAuthStore(
    (state: AuthState) => state.isAuthenticated
  );

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await login(username, password);
  };

  // ⬅️ Redirect when authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate("/todo");
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(white_90%,#cbd5e1_90%)] bg-[length:100%_40px]">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-300 p-6 rounded-4xl shadow-2xl w-96"
      >
        <h2 className="text-2xl font-bold mb-4">Login</h2>
        {error && <p className="text-red-500 mb-2">{error}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="mt-4 text-center">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-600 underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
