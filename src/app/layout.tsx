import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "./components/Navbar";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Arduino Academiya",
  description: "Futuristic IT School for Arduino, Robotics, and Programming.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} min-h-screen bg-background text-foreground antialiased flex flex-col`}>
        <Navbar />

        <main className="flex-1 flex flex-col">
          {children}
        </main>

        {/* Footer */}
        <footer className="glass mt-auto py-8 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} Arduino Academiya. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
