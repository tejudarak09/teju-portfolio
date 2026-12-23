import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

const siteUrl = "https://teju-portfolio-azui.vercel.app";
const title = "Tejasvi Darak — Data Analyst & Data Engineer";
const description =
  "Portfolio of Tejasvi Darak, Data Analyst and Data Engineer in Hyderabad: SQL, Python, Power BI and Tableau analytics, plus ETL, dbt, Airflow, Kafka, PySpark and AWS data pipelines.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Data Analyst",
    "Data Engineer",
    "SQL",
    "Python",
    "Power BI",
    "Tableau",
    "dbt",
    "Apache Airflow",
    "Apache Kafka",
    "PySpark",
    "AWS",
    "Business Intelligence",
    "Hyderabad",
  ],
  authors: [{ name: "Tejasvi Darak", url: siteUrl }],
  creator: "Tejasvi Darak",
  alternates: { canonical: "/" },
  icons: { icon: "/icon.svg" },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Tejasvi Darak — Portfolio",
    title,
    description,
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
  robots: { index: true, follow: true },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Tejasvi Darak",
  jobTitle: "Data Analyst & Data Engineer",
  url: siteUrl,
  email: "mailto:tejudarak002@gmail.com",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Hyderabad",
    addressCountry: "IN",
  },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "KL University",
  },
  sameAs: [
    "https://www.linkedin.com/in/tejasvidarak/",
    "https://github.com/tejudarak09",
  ],
  knowsAbout: [
    "Data Analytics",
    "Data Engineering",
    "SQL",
    "Python",
    "Power BI",
    "Tableau",
    "dbt",
    "Apache Airflow",
    "Apache Kafka",
    "PySpark",
    "AWS",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
