import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://abhigyanmishra.dev"),
  title: "Abhigyan Mishra | Software Engineer & Full-Stack Developer",
  description:
    "Portfolio of Abhigyan Mishra, a Software Engineer & Full-Stack Developer specializing in Next.js, React, TypeScript, backend development, database design, and scalable production systems.",
  keywords: [
    "Abhigyan Mishra",
    "Software Engineer",
    "Full-Stack Developer",
    "Frontend Developer",
    "Next.js",
    "TypeScript",
    "React",
    "Node.js",
    "Tailwind CSS",
    "Portfolio",
  ],
  authors: [{ name: "Abhigyan Mishra" }],
  creator: "Abhigyan Mishra",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://abhigyanmishra.dev",
    title: "Abhigyan Mishra | Software Engineer & Full-Stack Developer",
    description:
      "Software engineer experienced in building and deploying production web applications, scalable business platforms, and responsive user interfaces.",
    siteName: "Abhigyan Mishra Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhigyan Mishra | Software Engineer & Full-Stack Developer",
    description:
      "Software engineer experienced in building and deploying production web applications, scalable business platforms, and responsive user interfaces.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Abhigyan Mishra",
    jobTitle: "Software Engineer",
    url: "https://abhigyanmishra.dev",
    sameAs: [
      "https://github.com/abhigyanmishra219",
      "https://linkedin.com/in/abhigyanmishra06",
    ],
    worksFor: {
      "@type": "Organization",
      name: "Digifootprints",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Roorkee Institute of Technology",
    },
    knowsAbout: [
      "Software Engineering",
      "Full-Stack Development",
      "Frontend Development",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "Tailwind CSS",
      "REST APIs",
      "Database Design",
      "Web Accessibility",
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
      style={{ colorScheme: "dark" }}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-zinc-950 text-zinc-100 min-h-screen flex flex-col font-sans selection:bg-violet-900/50 selection:text-white">
        {children}
      </body>
    </html>
  );
}
