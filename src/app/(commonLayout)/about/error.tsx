"use client";
import { HyperText } from "@/components/ui/hyper-text";
import { useEffect } from "react";

export default function AboutError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.log(error);
  }, []);
  return (
    <div className="w-full h-[calc(100svh-100px)] flex flex-col items-center justify-center">
      <div className="text-center space-y-4">
        <HyperText className="text-5xl">Something went wrong </HyperText>

        <h2 className="text-2xl font-semibold">Please try again later.</h2>
      </div>
      <button onClick={() => reset()}>Retry</button>
    </div>
  );
}
