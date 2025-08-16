"use client"; // Ensure it's a Client Component

import styles from "./Footer.module.css";
import { FaGithub } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { CiFacebook } from "react-icons/ci";
import { SlSocialLinkedin } from "react-icons/sl";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.menu}>
        <ul>
          <li>
            <Link href="/about">
              <h4>About</h4>
            </Link>
          </li>
          <li>
            <Link href="/blog">
              <h4>Blog</h4>
            </Link>
          </li>
          <li>
            <Link href="/projects">
              <h4>Projects</h4>
            </Link>
          </li>
          <li>
            <Link href="/contact">
              <h4>Contact</h4>
            </Link>
          </li>
        </ul>
      </div>

      <div className={styles.social}>
        <Link
          href="https://www.facebook.com/bryant.amethgaye"
          target="_blank"
          rel="noopener noreferrer"
        >
          <CiFacebook />
        </Link>
        <Link
          href="https://twitter.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaXTwitter />
        </Link>
        <Link
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          <SlSocialLinkedin />
        </Link>
        <Link
          href="https://github.com/MouhamadouGaye"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaGithub />
        </Link>
      </div>

      <div className={styles.copyright}>
        {/* &copy; 2024 MGaye. All Rights Reserved. */}
        <p>© 2024 Finance & Economy Data Hub. All rights reserved.</p>
        <a href="#" className={styles.hedera}>
          Powered by MGaye
        </a>
      </div>
    </footer>
  );
}
