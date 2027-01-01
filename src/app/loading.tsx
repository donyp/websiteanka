import React from "react";

export default function Loading() {
  return (
    <div
      aria-hidden="true"
      className="fixed top-0 inset-x-0 z-[70] h-[3px] bg-[#3d3b6b]/15 overflow-hidden pointer-events-none"
    >
      <div className="h-full w-2/5 bg-[#3d3b6b] rounded-full animate-top-loader" />
    </div>
  );
}
