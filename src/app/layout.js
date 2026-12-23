import { cookies } from "next/headers";
import "./globals.css";
import Nav from "@/components/Nav";
import LanguageProvider from "@/components/LanguageProvider";
import { getContent } from "@/lib/content";
import { LANG_COOKIE } from "@/lib/languages";
import { currentUser } from "@/lib/user";

export const metadata = {
  title: "Deutsch Reaktivierung — dein B2/TELC Trainer",
  description:
    "Ein persönlicher Deutschlehrer für Wiederaktivierung auf dem Weg zurück zu B2/C1, mit Erklärungen in deiner Sprache.",
};

export default async function RootLayout({ children }) {
  const cookieLang = cookies().get(LANG_COOKIE)?.value;
  const content = getContent(cookieLang);
  const user = await currentUser();

  return (
    <html lang="de">
      <body className="font-body text-ink-950 antialiased">
        <LanguageProvider lang={content ? cookieLang : null} content={content} code={user?.code || null}>
          <div className="flex flex-col md:flex-row min-h-screen max-w-[1400px] mx-auto">
            <Nav />
            <main className="flex-1 px-4 md:px-10 py-6 md:py-10 min-w-0">{children}</main>
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}
