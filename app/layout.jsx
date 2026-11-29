import "./globals.css";
export const metadata = {title:"Rahul Creative's — Portfolio 2026",description:"Campaign artwork, architectural renderings and short films.",icons:{icon:"/assets/icons/studio-mark.svg"}};
export default function Layout({children}) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/assets/fonts/instrument-serif.woff2" as="font" type="font/woff2" crossOrigin="anonymous"/>
        <link rel="preload" href="/assets/vendor/gsap.min.js" as="script"/>
        <link rel="preload" href="/assets/vendor/ScrollTrigger.min.js" as="script"/>
        <link rel="preload" href="/studio.js" as="script"/>
      </head>
      <body>{children}</body>
    </html>
  );
}
