import "./globals.css";
import { ThemeProvider } from "next-themes";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export const metadata = {
  title: "Thoughts by Vishal",
  description: "Tech tutorials, Python tips, sports stories, and political insights — all in one place."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <header className="border-b border-border/80">
            <div className="container flex items-center justify-between py-4">
              <Link href="/" className="font-bold text-xl">My Blog</Link>
              <div className="flex items-center gap-2">
                <Link href="/" className="btn">Home</Link>
                <a href="https://github.com/v1-coder-max" target="_blank" className="btn">GitHub</a>
                <ThemeToggle />
              </div>
            </div>
          </header>
          <main className="container py-8">{children}</main>
          <footer className="border-t border-border/80">
            <div className="container py-6 text-sm text-muted">
              © {new Date().getFullYear()} • Built with Next.js • Markdown-powered
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
