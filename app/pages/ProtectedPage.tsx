// pages/protected.tsx
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export default function ProtectedPage() {
  const [authenticated, setAuthenticated] = useState<boolean>(false);
  const router = useRouter();

  useEffect(() => {
    // Example authentication check
    const isAuthenticated = true; // Replace with actual authentication logic (e.g., token)

    if (!isAuthenticated) {
      router.push("/");
    } else {
      setAuthenticated(true);
    }
  }, [router]);

  if (!authenticated) return <p>Loading...</p>;

  return <h1>Welcome to the Protected Page!</h1>;
}
