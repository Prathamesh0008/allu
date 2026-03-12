import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-heading",
  subsets: ["latin"],
});

export const metadata = {
  title: "Alluvi Biopharma | Advanced Pharmaceutical Innovation",
  description:
    "Premium biotechnology and pharmaceutical company website featuring advanced research, manufacturing excellence, and global healthcare distribution.",
  keywords: [
    "biotechnology",
    "pharmaceutical manufacturing",
    "R&D",
    "injectables",
    "peptides",
    "scientific innovation",
  ],
  openGraph: {
    title: "Alluvi Biopharma",
    description:
      "Advanced biotech research and pharmaceutical manufacturing with global distribution.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
