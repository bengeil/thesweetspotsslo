import type { Metadata } from "next";
import DinnerInvitation from "./invitation";

const title = "Sweet Spots & Friends Dinner RSVP";
const description = "Thursday, December 17 at 7 PM. RSVP for dinner.";
const site = "https://bengeil.github.io/thesweetspotsslo";
const image = {
  url: `${site}/dinner-preview.jpg`,
  width: 1200,
  height: 900,
  alt: "Ryan in a hamburger costume with a friend",
};

export const metadata: Metadata = {
  title,
  description,
  openGraph: {
    type: "website",
    url: `${site}/dinner/`,
    title,
    description,
    images: [image],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [image],
  },
};

export default function DinnerPage() {
  return <DinnerInvitation />;
}
