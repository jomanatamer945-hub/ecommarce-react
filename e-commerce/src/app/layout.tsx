

import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Providers from "./provider";
import AuthGuard from "@/components/mycomponents/authGuard";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className="antialiased"
    >
      <body className="font-sans">
        <ThemeProvider>
          <Providers>
            <AuthGuard>
              {children}
            </AuthGuard>
          </Providers>
        </ThemeProvider>
      </body>
    </html>
  );
}
