import "./globals.css";
import Nav from "@/components/Nav";

export const metadata = {
  title: "Deutsch Reaktivierung — dein B2/TELC Trainer",
  description:
    "Ein persönlicher Deutschlehrer für Wiederaktivierung, gebaut für Dari-sprechende Lerner auf dem Weg zurück zu B2/C1.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="de">
      <body className="font-body text-ink-950 antialiased">
        <div className="flex flex-col md:flex-row min-h-screen max-w-[1400px] mx-auto">
          <Nav />
          <main className="flex-1 px-4 md:px-10 py-6 md:py-10 min-w-0">{children}</main>
        </div>
      </body>
    </html>
  );
}
