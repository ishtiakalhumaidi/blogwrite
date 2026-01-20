import { MorphingText } from "@/components/ui/morphing-text"
export default function Loading() {
  return (
    <div className="w-full h-[calc(100svh-100px)] flex flex-col items-center justify-center"><MorphingText texts={["Loading...", "Be Patient", "Good Things Are On The Way"]} /></div>
  )
}
