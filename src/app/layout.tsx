import { getTenantStyle } from "@/themes/colors";
import type { Metadata } from "next";
import { Quicksand } from "next/font/google";
import "./globals.css";
import ClientProvider from "./providers/clientProvider";
import ServerProvider from "./providers/serverProvider";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Fynancial",
  description: "The only digital experience platform",
  icons: {
    icon: "/favicon.ico",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const tenantData = await getTenantStyle();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${quicksand.className} antialiased duration-250`}>
        {tenantData.isColor && <style>{tenantData.color}</style>}
        <ServerProvider>
          <ClientProvider authInfo={tenantData.tenantInfo}>
            {children}
          </ClientProvider>
        </ServerProvider>
      </body>
    </html>
  );
}
