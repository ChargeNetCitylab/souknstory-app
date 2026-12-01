import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://souknstory.com"),
  title: "Souk n Story · Moroccan kitchen in Charlotte · Opening Feb 12",
  description:
    "Build-your-own Moroccan bowls and wraps, made fresh every morning and delivered across Charlotte. Become a Founding Flyer before we open on Feb 12, 2027.",
  openGraph: {
    title: "Souk n Story · Morocco, no passport needed",
    description: "Moroccan bowls and wraps delivered across Charlotte. Opening Feb 12, 2027.",
    url: "https://souknstory.com",
    siteName: "Souk n Story",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
