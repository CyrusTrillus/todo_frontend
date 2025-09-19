import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../src/store/useAuthStore";

export default function Register() {
  const register = useAuthStore((state) => state.register);
  const loading = useAuthStore((state) => state.loading);
  const error = useAuthStore((state) => state.error);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [formError, setFormError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!username.trim()) {
      setFormError("Username is required");
      return;
    }

    if (!password.trim()) {
      setFormError("Password is required");
      return;
    }

    setFormError(""); // clear error if all good
    await register(username, password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[linear-gradient(white_90%,#cbd5e1_90%)] bg-[length:100%_40px]">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-300 p-6 rounded-4xl shadow-2xl w-96"
      >
        <h2 className="text-2xl font-bold mb-4">Register</h2>
        {formError && <p className="text-red-500 mb-2">{formError}</p>}
        {error && <p className="text-red-500 mb-2">{error}</p>}

        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full mb-3 p-2 border rounded"
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-green-500 text-white py-2 rounded hover:bg-green-600"
        >
          {loading ? "Registering..." : "Register"}
        </button>

        <p className="mt-4 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-600 underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
