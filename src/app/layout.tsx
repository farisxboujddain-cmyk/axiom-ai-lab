import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "AXIOM AI LAB",
  description: "A private browser-based AI experimentation workspace by AXIOMTECH."
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
