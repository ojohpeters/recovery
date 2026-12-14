"use client";

import dynamic from "next/dynamic";

const DataCube = dynamic(() => import("./DataCube"), { ssr: false });

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]" aria-hidden="true">
      <div className="absolute inset-[8%] rounded-full bg-[conic-gradient(from_200deg,#8a5cff,#2fe6ff,#ff6ec7,#8a5cff)] opacity-40 blur-3xl" />
      <DataCube />
      <div className="chip left-0 top-[16%] sm:-left-2"><i /><span>Lost partition <b>located</b></span></div>
      <div className="chip right-0 top-[44%] sm:-right-4" style={{ animationDelay: "-2s" }}><i /><span>File system <b>rebuilt</b></span></div>
      <div className="chip bottom-[12%] left-[8%]" style={{ animationDelay: "-4s" }}><i /><span>Saved to <b>your backup drive</b></span></div>
    </div>
  );
}
