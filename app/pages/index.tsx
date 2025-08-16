// pages/index.tsx for auth
"use client";
// pages/index.tsx for auth
import { useState } from "react";
import { useRouter } from "next/router";
import styles from "./AuthModal.module.css";

export default function Home() {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [isSignUp, setIsSignUp] = useState<boolean>(false);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const type = isSignUp ? "signup" : "signin";
    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, type }),
    });

    const data = await response.json();
    if (response.ok) {
      router.push("/protected");
    } else {
      console.log(data.error);
    }
  };

  return (
    <div>
      <button
        onClick={() => setShowModal(true)}
        className={styles.openModalBtn}
      >
        Sign In / Sign Up
      </button>

      {showModal && (
        <div className={styles.modal}>
          <div className={styles.modalContent}>
            <h2>{isSignUp ? "Sign Up" : "Sign In"}</h2>
            <form onSubmit={handleSubmit}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button type="submit">{isSignUp ? "Sign Up" : "Sign In"}</button>
            </form>
            <button onClick={() => setIsSignUp(!isSignUp)}>
              {isSignUp
                ? "Already have an account? Sign In"
                : "New here? Sign Up"}
            </button>
            <button
              onClick={() => setShowModal(false)}
              className={styles.closeBtn}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
