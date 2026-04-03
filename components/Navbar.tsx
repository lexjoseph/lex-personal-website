import React from "react";
import Link from "next/link";

const Navbar = () => {
  return (
    <header>
      <nav>
        <Link href="/"> Home</Link>

        <ul>
          <Link href="/about">About</Link>
          <Link href="/">Something else</Link>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
