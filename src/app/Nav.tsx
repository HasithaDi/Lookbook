"use client";

import React, { useEffect, useState } from "react";

export default function Nav() {
  const [pathname, setPathname] = useState("/");

  useEffect(() => {
    // Client-side location path
    setPathname(window.location.pathname);
  }, []);

  return (
    <nav className="main-menu mobile-menu">
      <ul>
        <li>
          <a href="/" className={pathname === "/" ? "active" : ""}>
            Home
          </a>
        </li>
        <li>
          <a href="/shop" className={pathname === "/shop" ? "active" : ""}>
            Shop
          </a>
          <ul className="sub-menu">
            <li>
              <a href="/product" className={pathname === "/product" ? "active" : ""}>
                Product Page
              </a>
            </li>
            <li>
              <a href="/shipping" className={pathname === "/shipping" ? "active" : ""}>
                Shopping Cart
              </a>
            </li>
            <li>
              <a href="/check-out" className={pathname === "/check-out" ? "active" : ""}>
                Check Out
              </a>
            </li>
          </ul>
        </li>
        <li>
          <a href="/about" className={pathname === "/about" ? "active" : ""}>
            About
          </a>
        </li>
        <li>
          <a href="/blog" className={pathname === "/blog" ? "active" : ""}>
            Blog
          </a>
        </li>
        <li>
          <a href="/contact" className={pathname === "/contact" ? "active" : ""}>
            Contact
          </a>
        </li>
      </ul>
    </nav>
  );
}
