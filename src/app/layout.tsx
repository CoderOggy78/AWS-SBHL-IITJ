import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://aws-sbg-iitj.ac.in"),
  title: "AWS Student Builder Group IITJ | IIT Jodhpur",
  description: "The student-led AWS Student Builder Group at IIT Jodhpur. Explore cloud learning, hands-on labs, events and community resources.",
  keywords: ["AWS", "AWS Student Builder Group IITJ", "IIT Jodhpur", "Cloud Computing", "DevOps", "Amazon Bedrock"],
  authors: [{ name: "AWS Student Builder Group IITJ" }],
  icons: { icon: "/brand/aws-sbg-grid-favicon.png", apple: "/brand/aws-sbg-grid-favicon.png" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
