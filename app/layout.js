import "./globals.css";

export const metadata = {
  title: "Perfect Touch Spa | Premium Wellness Retreat in Oyo State",
  description: "Step away from the noise. Discover premium massage therapies, natural detox products, and holistic wellness treatments in Oyo State.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="antialiased scroll-smooth">
      <body>{children}</body>
    </html>
  );
}