// // pages/api/auth.ts
// import type { NextApiRequest, NextApiResponse } from "next";
// import { query } from "../../lib/db";
// import bcrypt from "bcrypt";

// type Data = {
//   message?: string;
//   error?: string;
//   user?: {
//     id: number;
//     email: string;
//   };
// };

// export default async function handler(
//   req: NextApiRequest,
//   res: NextApiResponse<Data>
// ) {
//   const { email, password, type } = req.body;

//   if (req.method === "POST") {
//     if (!email || !password || !type) {
//       return res.status(400).json({ error: "Missing fields" });
//     }

//     if (type === "signup") {
//       // Handle signup
//       const hashedPassword = await bcrypt.hash(password, 10);
//       try {
//         const result = await query(
//           `INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email`,
//           [email, hashedPassword]
//         );
//         res.status(200).json({ message: "User created", user: result.rows[0] });
//       } catch (error) {
//         res.status(400).json({ error: "User already exists" });
//       }
//     } else if (type === "signin") {
//       // Handle sign in
//       try {
//         const result = await query(`SELECT * FROM users WHERE email = $1`, [
//           email,
//         ]);
//         const user = result.rows[0];

//         if (user && (await bcrypt.compare(password, user.password))) {
//           // Implement cookie or session handling if needed here
//           res.status(200).json({ message: "Authenticated", user });
//         } else {
//           res.status(401).json({ error: "Invalid credentials" });
//         }
//       } catch (error) {
//         res.status(500).json({ error: "Authentication error" });
//       }
//     }
//   } else {
//     res.setHeader("Allow", ["POST"]);
//     res.status(405).end(`Method ${req.method} Not Allowed`);
//   }
// }

// pages/api/auth.ts
// pages/api/auth.ts
import type { NextApiRequest, NextApiResponse } from "next";
import { query } from "../../lib/db";
import bcrypt from "bcrypt";

type Data = {
  message?: string;
  error?: string;
  user?: {
    id: number;
    email: string;
  };
};

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse<Data>
) {
  const { email, password, type } = req.body;

  if (req.method === "POST") {
    if (!email || !password || !type) {
      return res.status(400).json({ error: "Missing fields" });
    }

    if (type === "signup") {
      // Handle signup
      const hashedPassword = await bcrypt.hash(password, 10);
      try {
        const result = await query(
          `INSERT INTO users (email, password) VALUES ($1, $2) RETURNING id, email`,
          [email, hashedPassword]
        );
        res.status(200).json({ message: "User created", user: result.rows[0] });
      } catch (error) {
        res.status(400).json({ error: "User already exists" });
      }
    } else if (type === "signin") {
      // Handle sign in
      try {
        const result = await query(`SELECT * FROM users WHERE email = $1`, [
          email,
        ]);
        const user = result.rows[0];

        if (user && (await bcrypt.compare(password, user.password))) {
          // Implement cookie or session handling if needed here
          res.status(200).json({ message: "Authenticated", user });
        } else {
          res.status(401).json({ error: "Invalid credentials" });
        }
      } catch (error) {
        res.status(500).json({ error: "Authentication error" });
      }
    }
  } else {
    res.setHeader("Allow", ["POST"]);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
