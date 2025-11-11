import "./globals.css";
import ClientRoot from "./ClientRoot";

export const metadata = { title: "Siddhansh" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-black text-[var(--hacker)]">
        <div className="crt min-h-dvh">
          <ClientRoot>{children}</ClientRoot>
        </div>
      </body>
    </html>
  );
}
