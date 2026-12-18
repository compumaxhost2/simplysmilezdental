import type { Metadata, Viewport } from 'next';
import InvisalignVsBracesHyderabadBlogPage from '@/src/views/blogs/InvisalignVsBracesHyderabadBlogPage';

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Invisalign vs Braces in Hyderabad: Cost, Benefits & Treatment",
  description: "Comparing Invisalign vs braces in Hyderabad? Explore costs, benefits and treatment options for adults and teens at Simply Smilez Dental Clinic.",
  keywords: "Invisalign vs Braces in Hyderabad, Invisalign cost in Hyderabad, Best Invisalign clinic in Hyderabad, Invisalign dentist near me, Invisible teeth aligners, Clear aligners in Shaikpet, Ceramic braces in Hyderabad, Orthodontist in Shaikpet, Invisalign treatment in Manikonda, Braces vs clear aligners",
  authors: [{ name: "Simply Smilez Dental Clinic" }],
  alternates: {
    canonical: "https://www.simplysmilezdental.in/blog/invisalign-vs-braces-hyderabad",
  },
  robots: "index, follow",
  other: {
    referrer: "strict-origin-when-cross-origin",
  },
  openGraph: {
    type: "article",
    title: "Invisalign vs Braces in Hyderabad: Cost, Benefits & Treatment",
    description: "Comparing Invisalign vs braces in Hyderabad? Explore costs, benefits and treatment options for adults and teens at Simply Smilez Dental Clinic.",
    url: "https://www.simplysmilezdental.in/blog/invisalign-vs-braces-hyderabad",
    siteName: "Simply Smilez Dental Clinic",
    images: [
      {
        url: "https://www.simplysmilezdental.in/images/invisalign-vs-braces-hyderabad.jpg",
        alt: "Invisalign clear aligners vs traditional metal braces in Hyderabad at Simply Smilez Dental Clinic",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Invisalign vs Braces in Hyderabad: Cost, Benefits & Treatment",
    description: "Compare Invisalign and traditional braces in Hyderabad. Explore treatment costs, benefits and orthodontic options at Simply Smilez Dental Clinic.",
    images: ["https://www.simplysmilezdental.in/images/invisalign-vs-braces-hyderabad.jpg"],
  },
};

const blogSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": "https://www.simplysmilezdental.in/#dentist",
  "name": "Simply Smilez Dental Clinic",
  "url": "https://www.simplysmilezdental.in/",
  "image": "https://www.simplysmilezdental.in/images/invisalign-vs-braces-hyderabad.jpg",
  "telephone": [
    "+91-77993-76656",
    "+91-96033-38904"
  ],
  "email": "info.invisaligndental@gmail.com",
  "priceRange": "$$",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "P.V. Reddy Complex, 1st Floor, Dwaraka Nagar Colony, O.U. Colony Road, Shaikpet",
    "addressLocality": "Hyderabad",
    "addressRegion": "Telangana",
    "postalCode": "500008",
    "addressCountry": "IN"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "address": "Shaikpet, Hyderabad, Telangana, India"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Hyderabad"
    },
    {
      "@type": "Place",
      "name": "Shaikpet"
    },
    {
      "@type": "Place",
      "name": "Manikonda"
    },
    {
      "@type": "Place",
      "name": "Tolichowki"
    },
    {
      "@type": "Place",
      "name": "Raidurg"
    },
    {
      "@type": "Place",
      "name": "Film Nagar"
    },
    {
      "@type": "Place",
      "name": "Jubilee Hills"
    }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "10:00",
      "closes": "20:30"
    },
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": "Sunday",
      "opens": "10:30",
      "closes": "13:00"
    }
  ],
  "employee": {
    "@type": "Person",
    "name": "Dr. Susheel Kumar",
    "url": "https://www.simplysmilezdental.in/doctor/dr-susheel-kumar",
    "jobTitle": "Pediatric Dentist and Implantologist",
    "honorificPrefix": "Dr.",
    "hasCredential": [
      "BDS",
      "MDS in Pediatric and Preventive Dentistry"
    ],
    "memberOf": {
      "@type": "Organization",
      "name": "Indian Society of Pedodontics and Preventive Dentistry"
    }
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Dental Treatments",
    "itemListElement": [
      {
        "@type": "OfferCatalog",
        "name": "Invisalign and Clear Aligners"
      },
      {
        "@type": "OfferCatalog",
        "name": "Traditional and Ceramic Braces"
      },
      {
        "@type": "OfferCatalog",
        "name": "Pediatric Dentistry"
      },
      {
        "@type": "OfferCatalog",
        "name": "Dental Implants"
      }
    ]
  }
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <InvisalignVsBracesHyderabadBlogPage />
    </>
  );
}
