import type { CSSProperties } from "react";

export function BlueprintBackdrop() {
  const railStyle: CSSProperties = {
    borderColor: "#E2DFD7",
  };

  return (
    <>
      {/* Subtle architectural vertical blueprint guide lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 mx-auto max-w-[1440px]"
      >
        <div
          style={railStyle}
          className="absolute inset-y-0 left-0 hidden w-px border-l min-[1440px]:block"
        />
        <div
          style={railStyle}
          className="absolute inset-y-0 right-0 hidden w-px border-r min-[1440px]:block"
        />
        <div
          style={railStyle}
          className="absolute inset-y-0 left-[41.6667%] hidden w-px border-l lg:block"
        />
        <div
          style={railStyle}
          className="absolute inset-y-0 left-[8.3333%] hidden w-px border-l opacity-45 xl:block"
        />
        <div
          style={railStyle}
          className="absolute inset-y-0 right-[8.3333%] hidden w-px border-r opacity-45 xl:block"
        />
      </div>

      {/* Delicate 2% paper grain overlay */}
      <div
        aria-hidden="true"
        className="paper-grain pointer-events-none fixed inset-0 z-50 opacity-[0.02]"
      />
    </>
  );
}
