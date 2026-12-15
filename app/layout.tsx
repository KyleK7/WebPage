import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import MobileActionBar from "@/components/MobileActionBar";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import { site, siteUrl } from "@/lib/site";
import "./globals.css";

const description =
  "Clear, stress-free home financing in Port Orange, Daytona Beach and Volusia County. Local pre-approvals and direct communication with your loan officer.";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} | Home loans in ${site.market}`,
    template: `%s | ${site.name}`,
  },
  description,
  metadataBase: new URL(siteUrl),
  // What a texted or shared link shows as its preview.
  openGraph: {
    type: "website",
    siteName: `${site.name}, ${site.title}`,
    title: `${site.name} | Home loans in ${site.market}`,
    description,
    locale: "en_US",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#15302b" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${schibsted.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <MobileActionBar />
      </body>
    </html>
  );
}
