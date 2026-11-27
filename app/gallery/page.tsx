import type { Metadata } from "next";

import Footer from "../component/website/Footer";
import Navbar from "../component/website/Navbar";
import GalleryGrid from "./component/GalleryGrid";
import GalleryHero from "./component/GalleryHero";

export const metadata: Metadata = {
  title: "Gallery | Dr Manish Aggarwal, Delhi Lung Centre",

  description:
    "Explore Dr. Manish Aggarwal's gallery featuring clinical achievements, bronchoscopy procedures, medical conferences, patient care initiatives and healthcare events in Delhi NCR.",

  keywords: [
    "Dr Manish Aggarwal Gallery",
    "Dr Manish Aggarwal Photos",
    "Pulmonologist in Delhi",
    "Interventional Pulmonology Delhi",
    "Bronchoscopy Specialist Delhi",
    "EBUS Specialist Delhi",
    "Delhi Lung Centre",
    "Medical Conferences Delhi",
    "Pulmonology Clinical Achievements",
    "Patient Care Gallery",
  ],

  alternates: {
    canonical: "https://www.drmanishaggarwal.com/gallery",
  },

  openGraph: {
    title: "Gallery | Dr Manish Aggarwal, Delhi Lung Centre",
    description:
      "Explore clinical milestones, medical conferences, advanced pulmonology procedures and patient care initiatives by Dr. Manish Aggarwal.",
    url: "https://www.drmanishaggarwal.com/gallery",
    siteName: "Delhi Lung & Bronchoscopy Centre",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "./logo-new.png",
        width: 750,
        alt: "Dr. Manish Aggarwal Logo",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Gallery | Dr Manish Aggarwal, Delhi Lung Centre",
    description:
      "Explore clinical achievements, medical events and patient care moments from Dr. Manish Aggarwal's practice.",
    images: [
      {
        url: "./logo-new.png",
        width: 750,
        alt: "Dr. Manish Aggarwal Logo",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <GalleryHero />
      <GalleryGrid />
      <Footer />
    </>
  );
}
