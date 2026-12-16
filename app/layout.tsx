import FrogCursor from "@/components/FrogCursor";
import type { Metadata } from "next";
import { Poppins, Inter, Roboto, Philosopher, Yellowtail, Averia_Serif_Libre } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import KaiMaBadge from "@/components/KaiMaBadge";
import FroggyGuide from "@/components/FroggyGuide";
import FlightJourney from "@/components/FlightJourney";
import SoundManager from "@/components/SoundManager";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
  display: "swap",
});

const philosopher = Philosopher({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-philosopher",
  display: "swap",
});

const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-yellowtail",
  display: "swap",
});

const averia = Averia_Serif_Libre({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-averia",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GeoFroggy - Discover New Voices, New Cultures",
  description:
    "Discover new voices, new cultures, and a new way to see the world. Celebrating Cultures. Connecting People. One Story at a Time.",
  icons: {
    icon: "/favicon.ico",
  },
};

const ASSET_RECOVERY_SCRIPT = `(function(){try{
var u=new URL(window.location.href);
if(u.searchParams.has("_gf_v")){u.searchParams.delete("_gf_v");window.history.replaceState(null,"",u.pathname+(u.search||"")+u.hash);}
function recover(){try{var k="gf_asset_recover",now=Date.now(),prev=Number(sessionStorage.getItem(k)||"0");if(now-prev<15000)return;sessionStorage.setItem(k,String(now));var n=new URL(window.location.href);n.searchParams.set("_gf_v",String(now));window.location.replace(n.toString());}catch(e){}}
window.addEventListener("error",function(e){var t=e&&e.target;if(!t||!t.tagName)return;var tag=t.tagName.toUpperCase();var url=t.href||t.src||"";if(url.indexOf("/_next/static/")===-1)return;if(tag==="SCRIPT"||(tag==="LINK"&&t.rel==="stylesheet")){recover();}},true);
window.addEventListener("unhandledrejection",function(e){var r=e&&e.reason;var msg=(r&&(r.message||String(r)))||"";if(/ChunkLoadError|CSS_CHUNK_LOAD_FAILED|Loading (CSS )?chunk|Failed to fetch dynamically imported module/i.test(msg)){recover();}});
function checkCss(){try{if(!getComputedStyle(document.documentElement).getPropertyValue("--primary").trim()){recover();}}catch(e){}}
window.addEventListener("load",function(){setTimeout(checkCss,120);});
window.addEventListener("pageshow",function(e){if(e&&e.persisted)setTimeout(checkCss,60);});
}catch(e){}})();`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable} ${roboto.variable} ${philosopher.variable} ${yellowtail.variable} ${averia.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: ASSET_RECOVERY_SCRIPT }} />
        {/* Fontshare CDN for Clash Display */}
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@400,500,600,700&display=swap"
        />
      </head>
      <body className="antialiased min-h-screen w-full overflow-x-hidden flex flex-col bg-white text-[#383838]">
        <FrogCursor />
        <SoundManager />
        <Navbar />
        <main className="flex-grow w-full min-w-0">{children}</main>
        <Footer />
        <KaiMaBadge />
        <FlightJourney />
        <FroggyGuide />
      </body>
    </html>
  );
}
