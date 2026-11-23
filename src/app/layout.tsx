import type { Metadata, Viewport } from "next";
import "@fontsource/montserrat/400.css";
import "@fontsource/montserrat/500.css";
import "@fontsource/montserrat/600.css";
import "@fontsource/montserrat/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Kaffee Krümel | Self-Service Kiosk",
  description: "Kaffee Krümel self-service kiosk for Chrome portrait displays.",
  applicationName: "Kaffee Krümel Kiosk",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  themeColor: "#00562C",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de" className="h-full antialiased">
      <body className="h-full overflow-hidden overscroll-none font-sans">
        {children}
      </body>
    </html>
  );
}
