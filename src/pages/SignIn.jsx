import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:3001/api/auth/login", {
        email,
        password,
      });
      localStorage.setItem("token", res.data.token );
      navigate("/");
    } catch (err) {
      alert("Login failed");
    }
  };

  return (
    <div className="max-w-md mx-auto mt-12 p-8 bg-amber-50 border border-amber-300 rounded-2xl shadow-lg">
      <h2 className="text-3xl font-bold text-amber-900 mb-6 text-center">Sign In</h2>
      <form onSubmit={handleSubmit} className="space-y-5">
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border border-amber-300 rounded focus:outline-none focus:ring-2 focus:ring-amber-600"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />
        <button
          type="submit"
          className="w-full bg-amber-700 hover:bg-amber-800 text-white py-3 rounded font-semibold transition"
        >
          Sign In
        </button>
      </form>
    </div>
  );
}
