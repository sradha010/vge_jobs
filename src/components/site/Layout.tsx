import { ReactNode } from "react";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <Nav />
      <main className="relative z-10">{children}</main>
      <Footer />
    </div>
  );
}
