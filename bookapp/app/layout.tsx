import "./globals.css";
import Navbar from "../components/Navbar";
import Providers from "./providers";

export const metadata = {
  title: "BookApp",
  description: "A simple bookstore app",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <header>
            <Navbar />
          </header>
          <main style={{ padding: "1rem" }}>{children}</main>
        </Providers>
      </body>
    </html>
  );
}
