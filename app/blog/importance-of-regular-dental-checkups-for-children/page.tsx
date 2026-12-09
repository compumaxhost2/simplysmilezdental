import type { Metadata, Viewport } from 'next';
import ImportanceOfRegularDentalCheckupsChildrenBlogPage from '@/src/views/blogs/ImportanceOfRegularDentalCheckupsChildrenBlogPage';

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  title: "Importance of Regular Dental Checkups for Children in Hyderabad | Simply Smilez",
  description: "Discover the importance of regular dental checkups for children in Hyderabad. Explore preventive pediatric dental care at Simply Smilez, Shaikpet.",
  keywords: "regular dental checkups for children, children's dental checkup, pediatric dentist in Hyderabad, kids dental clinic in Hyderabad, pediatric dentistry Shaikpet, children's dentist near Manikonda, dental clinic near Tolichowki, children's dental health",
  authors: [{ name: "Simply Smilez Dental Clinic" }],
  alternates: {
    canonical: "https://www.simplysmilezdental.in/blog/importance-of-regular-dental-checkups-for-children",
  },
  robots: "index, follow",
  other: {
    referrer: "strict-origin-when-cross-origin",
  },
  openGraph: {
    type: "article",
    title: "Importance of Regular Dental Checkups for Children in Hyderabad",
    description: "Learn why regular dental checkups are essential for children's oral health. Find preventive pediatric dental care at Simply Smilez, Shaikpet, Hyderabad.",
    url: "https://www.simplysmilezdental.in/blog/importance-of-regular-dental-checkups-for-children",
    siteName: "Simply Smilez Dental Clinic",
    images: [
      {
        url: "https://www.simplysmilezdental.in/images/childrens-dental-checkup-hyderabad.jpg",
        alt: "Children's dental checkup at Simply Smilez Dental Clinic in Shaikpet, Hyderabad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Importance of Regular Dental Checkups for Children in Hyderabad",
    description: "Discover how regular dental checkups protect children's teeth and support healthy smiles. Visit Simply Smilez Dental Clinic, Shaikpet, Hyderabad.",
    images: ["https://www.simplysmilezdental.in/images/childrens-dental-checkup-hyderabad.jpg"],
  },
};

const blogSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://www.simplysmilezdental.in/blog/importance-of-regular-dental-checkups-for-children#article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://www.simplysmilezdental.in/blog/importance-of-regular-dental-checkups-for-children"
      },
      "headline": "Importance of Regular Dental Checkups for Children: A Parent's Guide",
      "description": "Discover why regular dental checkups are important for children. Learn about preventive dental care, cavity prevention and pediatric dentistry at Simply Smilez Dental Clinic in Shaikpet, Hyderabad.",
      "image": "https://www.simplysmilezdental.in/images/childrens-dental-checkup-hyderabad.jpg",
      "datePublished": "2026-12-09",
      "dateModified": "2026-12-09",
      "author": {
        "@type": "Organization",
        "name": "Simply Smilez Dental Clinic",
        "url": "https://www.simplysmilezdental.in/"
      },
      "publisher": {
        "@id": "https://www.simplysmilezdental.in/#dentist"
      },
      "inLanguage": "en-IN",
      "articleSection": "Pediatric Dentistry",
      "keywords": [
        "Regular dental checkups for children",
        "Children's dental checkup",
        "Pediatric dentist in Hyderabad",
        "Kids dental clinic in Hyderabad",
        "Pediatric dentistry in Shaikpet",
        "Children's oral health",
        "Preventive pediatric dentistry"
      ]
    },
    {
      "@type": "Dentist",
      "@id": "https://www.simplysmilezdental.in/#dentist",
      "name": "Simply Smilez Dental Clinic",
      "url": "https://www.simplysmilezdental.in/",
      "telephone": [
        "+91-7799376656",
        "+91-9603338904"
      ],
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "P.V. Reddy Complex, 1st Floor, Dwaraka Nagar Colony, O.U. Colony Road, Shaikpet",
        "addressLocality": "Hyderabad",
        "addressRegion": "Telangana",
        "postalCode": "500008",
        "addressCountry": "IN"
      },
      "areaServed": [
        "Shaikpet",
        "O.U. Colony",
        "Manikonda",
        "Tolichowki",
        "Raidurg",
        "Puppalguda",
        "Film Nagar",
        "Jubilee Hills",
        "Hyderabad"
      ],
      "medicalSpecialty": "https://schema.org/Dentistry"
    },
    {
      "@type": "BreadcrumbList",
      "@id": "https://www.simplysmilezdental.in/blog/importance-of-regular-dental-checkups-for-children#breadcrumb",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://www.simplysmilezdental.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://www.simplysmilezdental.in/blog/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Importance of Regular Dental Checkups for Children",
          "item": "https://www.simplysmilezdental.in/blog/importance-of-regular-dental-checkups-for-children"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "@id": "https://www.simplysmilezdental.in/blog/importance-of-regular-dental-checkups-for-children#faq",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "How often should children visit the dentist?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Children should generally visit the dentist every six months for routine dental examinations. The frequency may vary depending on cavity risk, oral hygiene and individual dental needs."
          }
        },
        {
          "@type": "Question",
          "name": "At what age should a child first visit the dentist?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "A child's first dental visit should take place when the first tooth appears and no later than the first birthday."
          }
        },
        {
          "@type": "Question",
          "name": "Why are dental checkups important if my child has healthy-looking teeth?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Regular dental examinations help identify early cavities, plaque accumulation, gum inflammation and developing bite concerns that may not cause noticeable symptoms."
          }
        },
        {
          "@type": "Question",
          "name": "Are baby teeth important if they eventually fall out?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Baby teeth support chewing, speech development and the spacing of permanent teeth. Maintaining healthy primary teeth is an important part of childhood oral development."
          }
        },
        {
          "@type": "Question",
          "name": "Are fluoride treatments safe for children?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Professional fluoride treatments are commonly used to strengthen tooth enamel and reduce cavity risk. The type and amount should be appropriate for the child's age and dental needs."
          }
        },
        {
          "@type": "Question",
          "name": "What are dental sealants, and does my child need them?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Dental sealants are thin protective coatings applied to the chewing surfaces of certain teeth, particularly permanent molars. A dentist can assess whether they are suitable for your child."
          }
        },
        {
          "@type": "Question",
          "name": "Where can I find a children's dentist near Shaikpet, Hyderabad?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Simply Smilez Dental Clinic is located at P.V. Reddy Complex, Dwaraka Nagar Colony, O.U. Colony Road, Shaikpet, Hyderabad, and is accessible to families from nearby localities."
          }
        },
        {
          "@type": "Question",
          "name": "When should I take my child to the dentist immediately?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Arrange a prompt dental assessment if your child experiences persistent toothache, facial swelling, bleeding following an injury, a broken tooth or signs of dental infection. Facial swelling with difficulty swallowing or breathing requires urgent medical attention."
          }
        }
      ]
    }
  ]
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <ImportanceOfRegularDentalCheckupsChildrenBlogPage />
    </>
  );
}
