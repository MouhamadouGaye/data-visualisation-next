// import { useState } from "react";
// import styles from "./Header.module.css";
// import Link from "next/link";

// export default function Header() {
//   const [isOpen, setIsOpen] = useState(false);

//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   return (
//     <header className={styles.header}>
//       <div className={styles.logo}>MGaye</div>

//       <nav className={`${styles.nav} ${isOpen ? styles.open : ""}`}>
//         <ul>
//           <li>
//             <Link href="/about">
//               <a>About</a>
//             </Link>
//           </li>
//           <li>
//             <Link href="/blog">
//               <a>Blog</a>
//             </Link>
//           </li>
//           <li>
//             <Link href="/projects">
//               <a>Projects</a>
//             </Link>
//           </li>
//           <li>
//             <Link href="/contact">
//               <a>Contact</a>
//             </Link>
//           </li>
//         </ul>
//       </nav>

//       <div className={styles.hamburger} onClick={toggleMenu}>
//         <span></span>
//         <span></span>
//         <span></span>
//       </div>
//     </header>
//   );
// }

"use client"; // This marks the component as a Client Component

import { useState } from "react";
import styles from "./Header.module.css";
import Link from "next/link";
import ThemeToggle from "../theme/ThemeToggle";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <h1>MGaye</h1>
      </div>

      <nav className={`${styles.nav} ${isOpen ? styles.open : ""}`}>
        <ul>
          <li>
            <Link href="/about">
              <h3>About</h3>
            </Link>
          </li>
          <li>
            <Link href="/blog">
              <h3>Blog</h3>
            </Link>
          </li>
          <li>
            <Link href="/projects">
              <h3>Projects</h3>
            </Link>
          </li>
          <li>
            <Link href="/contact">
              <h3>Contact</h3>
            </Link>
          </li>
        </ul>
      </nav>
      <div>
        <ThemeToggle />
      </div>

      <div className={styles.hamburger} onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>
    </header>
  );
}
