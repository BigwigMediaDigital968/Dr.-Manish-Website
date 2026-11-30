import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Poppins } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import WhatsappFloat from "./component/website/WhatsappFloat";
import { ModalProvider } from "./Contexts/ModalContext";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Delhi Lung & Bronchoscopy Center",
  description: "Advanced Care for Asthma, Breathlessness & Sleep Disorders",
  icons: {
    icon: "/favicon.jpeg",
  },
  verification: {
    //Binge Webmaster Tool
    other: {
      "msvalidate.01": "CAF4A46F3E14340310B4851B09003565",
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ModalProvider>{children}</ModalProvider>
        <WhatsappFloat />

        {/* Google Analytics Script */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-X5ZSZ2MEY3"
          strategy="lazyOnload"
        />
        <Script id="google-analytics" strategy="lazyOnload">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-X5ZSZ2MEY3');
          `}
        </Script>

        {/* <!-- Clarity tracking code for https://drmanishaggarwal.com/ --> */}
        <Script id="ms-clarity" strategy="lazyOnload">
          {`
          (function(c,l,a,r,i,t,y){
            c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments) };
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i+"?ref=bwt";
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
          })(window, document, "clarity", "script", "yps23nwzcs");
          `}
        </Script>

      </body>
    </html>
  );
}
