"use client";

import Lottie from "lottie-react";

export default function AnimatedIcon({
  animationData,
}: {
  animationData: any;
}) {
  return (
    <div style={{ width: 150, height: 150 }}>
      <Lottie animationData={animationData} loop={true} autoplay={true} />
    </div>
  );
}
