import Link from "next/link";
import { HyperText } from "@/components/ui/hyper-text";
import { ShimmerButton } from "@/components/ui/shimmer-button";

export default function NotFound() {
  return (
    <div className="w-full h-[calc(100svh-100px)] flex flex-col items-center justify-center">
      <div className="text-center space-y-4">
        <HyperText className="text-5xl">404</HyperText>

        <h2 className="text-2xl font-semibold">Page Not Found</h2>

        <p className="text-gray-500">
          The page you are looking for doesn’t exist.
        </p>

        <Link href="/">
            <ShimmerButton className="shadow-2xl w-full">
              <span className="text-center text-sm leading-none font-medium tracking-tight whitespace-pre-wrap text-white lg:text-lg dark:from-white dark:to-slate-900/10 ">
                Go Home
              </span>
            </ShimmerButton>
        </Link>
      </div>
    </div>
  );
}
