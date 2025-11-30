export const metadata = {
  title: "EduSpark ? AI Assistant for Primary Teachers",
  description:
    "Generate creative lesson content, visual stories, and kids ebooks tailored for Indian classrooms.",
};

import "./globals.css";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="app-container">
          <header className="app-header">
            <div className="brand">
              <span className="logo">EduSpark</span>
              <span className="tagline">Inspire. Create. Teach.</span>
            </div>
            <nav className="nav">
              <a
                href="https://agentic-430a2dff.vercel.app"
                target="_blank"
                rel="noreferrer"
              >
                Live
              </a>
              <a
                href="https://nextjs.org"
                target="_blank"
                rel="noreferrer"
                className="muted"
              >
                Built with Next.js
              </a>
            </nav>
          </header>
          <main className="main">{children}</main>
          <footer className="footer">
            <span>Made for primary teachers in India ????</span>
          </footer>
        </div>
      </body>
    </html>
  );
}

