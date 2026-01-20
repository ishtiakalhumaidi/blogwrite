import { Navbar } from "@/components/layout/Navbar";
import type React from "react";

export default function CommonLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div>
    <Navbar/>
    {children}</div>;
}
