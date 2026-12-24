import type { Metadata } from "next";
import { Geist, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/site/ThemeProvider";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { buildRootMetadata, buildWebsiteJsonLd } from "@/lib/seo";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = buildRootMetadata();

const THEME_INIT_SCRIPT = `(function(){try{var d=document.documentElement;var isPrev=window.location.pathname.indexOf('/preview/')===0;var qs=isPrev?new URLSearchParams(window.location.search):null;var qt=qs?qs.get('theme'):null;var qp=qs?qs.get('preset'):null;var t=(qt==='dark'||qt==='light')?qt:localStorage.getItem('tenon-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){d.classList.add('dark');d.style.colorScheme='dark';}else{d.classList.remove('dark');d.style.colorScheme='light';}var p=(qp&&/^[a-z0-9-]+$/.test(qp))?qp:localStorage.getItem('tenon-preset');if(p&&/^[a-z0-9-]+$/.test(p)&&p!=='tenon-default'&&p!=='custom'){d.setAttribute('data-theme-preset',p);}else if(isPrev&&qp==='tenon-default'){d.removeAttribute('data-theme-preset');}var c=localStorage.getItem('tenon-custom-theme');if(c){var o=JSON.parse(c);if(o&&typeof o==='object'){var b=function(vars){if(!vars||typeof vars!=='object'||Array.isArray(vars))return '';var out='';var hb=false;var hbf=false;var ks=Object.keys(vars);for(var i=0;i<ks.length;i++){var k=ks[i];var v=vars[k];if(/^--[a-z0-9-]+$/.test(k)&&typeof v==='string'&&v.trim()&&!/[;{}<>@\\\\]/.test(v)){out+=k+':'+v.trim()+';';if(k==='--brand')hb=true;if(k==='--brand-foreground')hbf=true;}}if(out){if(!hb)out+='--brand:var(--primary);';if(!hbf)out+='--brand-foreground:var(--primary-foreground);';}return out;};var lc=b(o.lightVars);var dc=b(o.darkVars);if(lc||dc){var css=(lc?'[data-theme-preset="custom"]{'+lc+'}':'')+(dc?'.dark[data-theme-preset="custom"]{'+dc+'}':'');var st=document.getElementById('tenon-custom-theme-style');if(!st){st=document.createElement('style');st.id='tenon-custom-theme-style';(document.head||d).appendChild(st);}st.textContent=css;if(p==='custom'||!p){d.setAttribute('data-theme-preset','custom');}}}}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = buildWebsiteJsonLd();

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geist.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <ThemeProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
