"use client";
import Link from "next/link";
import React from "react";

const ExploreBtn = () => {
  return (
    // <button onClick={() => alert("I clicked it")}>
    //   <a href="/About">About</a>
    // </button>
    <Link href="/about">About</Link>
  );
};

export default ExploreBtn;
