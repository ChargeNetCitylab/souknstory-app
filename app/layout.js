import "./globals.css";

export const metadata = {
  metadataBase: new URL("https://souknstory.com"),
  title: "Souk n Story · Moroccan kitchen coming to Charlotte",
  description:
    "Build-your-own Moroccan bowls and wraps, made fresh every morning and delivered across Charlotte. Join the waitlist before we open on January 17, 2027.",
  openGraph: {
    title: "Souk n Story · Morocco, no passport needed",
    description: "Moroccan bowls and wraps delivered across Charlotte. Opening January 17, 2027.",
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
