// app/login/page.tsx or wherever your login component is located
"use client"; // Ensure this is at the top

import { useRouter } from "next/navigation"; // Use next/navigation for app directory
import { useState } from "react";

const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    // Simulate login and store auth token (replace this with actual API call)
    localStorage.setItem("authToken", "yourAuthToken");
    router.push("/dashboard"); // Redirect to the protected page
  };

  return (
    <div>
      <h1>Login</h1>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
