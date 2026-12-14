import type { Metadata } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/space-grotesk";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ETH-0 | Komunitas Keamanan Siber", template: "%s | ETH-0" },
  description: "Ethernet-0, komunitas jaringan dan keamanan siber Teknik Informatika UIN Maliki Malang sejak 2009. Study Club, IT Incubation, dan arena CTF.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className="h-full antialiased dark"
    >
      <body className="min-h-full flex flex-col bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 font-sans selection:bg-white selection:text-black">
        {children}
      </body>
    </html>
  );
}
