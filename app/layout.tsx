import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hatice Kartal – React-Native & Fullstack Developer",
  description: "Modern teknolojilerle kullanıcı dostu, ölçeklenebilir ve etkili çözümler üreten bir yazılım geliştiricisiyim.",
  keywords: ["React Native", "Fullstack Developer", "React", "Next.js", "TypeScript", "Portfolio"],
  authors: [{ name: "Hatice Kartal" }],
  openGraph: {
    title: "Hatice Kartal – React-Native & Fullstack Developer",
    description: "Modern teknolojilerle kullanıcı dostu, ölçeklenebilir ve etkili çözümler üreten bir yazılım geliştiricisiyim.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <body className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  const savedTheme = localStorage.getItem("theme");
                  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
                  const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);
                  if (shouldBeDark) {
                    document.documentElement.classList.add("dark");
                  } else {
                    document.documentElement.classList.remove("dark");
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}

