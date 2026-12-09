'use client';

import React, { useEffect, useState } from 'react';
import Link from '../../components/Link';

export default function ImportanceOfRegularDentalCheckupsChildrenBlogPage() {
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  useEffect(() => {
    if (window.scrollY > 0) {
      window.scrollTo(0, 0);
    }
  }, []);

  const toggleFaq = (id: number) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const faqs = [
    {
      id: 1,
      question: "How often should children visit the dentist?",
      answer: "Children should generally visit the dentist every six months for routine dental examinations. However, the recommended frequency may vary depending on cavity risk, oral hygiene, existing dental problems, and overall oral health. Children who are more susceptible to tooth decay may need more frequent visits to monitor their dental condition."
    },
    {
      id: 2,
      question: "At what age should a child first visit the dentist?",
      answer: "A child's first dental visit should take place when the first tooth appears or no later than their first birthday. Early dental visits help parents understand proper oral hygiene, feeding practices, fluoride use, and preventive care. They also allow the dentist to monitor the development of baby teeth."
    },
    {
      id: 3,
      question: "Why are dental checkups important if my child has healthy-looking teeth?",
      answer: "Healthy-looking teeth do not always mean that there are no dental problems. Early cavities, plaque accumulation, gum inflammation, and developing bite concerns may not cause noticeable symptoms. Regular examinations allow dentists to identify potential problems and recommend preventive care before they become more complicated."
    },
    {
      id: 4,
      question: "Are baby teeth really important if they eventually fall out?",
      answer: "Yes. Baby teeth support chewing, speech development, and the proper spacing of developing permanent teeth. Untreated cavities can cause pain and infection, while premature tooth loss may sometimes affect the alignment of permanent teeth. Maintaining healthy primary teeth is an important part of childhood oral development."
    },
    {
      id: 5,
      question: "Are fluoride treatments safe for children?",
      answer: "Professional fluoride treatments are commonly used in preventive pediatric dentistry to strengthen tooth enamel and reduce the risk of cavities. The type and amount of fluoride should be appropriate for the child's age and dental needs. A dentist can assess existing fluoride exposure and recommend suitable treatment."
    },
    {
      id: 6,
      question: "What are dental sealants, and does my child need them?",
      answer: "Dental sealants are thin protective coatings applied to the chewing surfaces of certain teeth, particularly permanent molars. They help prevent food particles and bacteria from collecting in deep grooves. Sealants can benefit children who are at risk of cavities, but suitability depends on the condition of their teeth."
    },
    {
      id: 7,
      question: "Where can I find a children's dentist near Shaikpet, Hyderabad?",
      answer: "Parents looking for pediatric dental care near Shaikpet can consider Simply Smilez Dental Clinic, located at P.V. Reddy Complex, Dwaraka Nagar Colony, O.U. Colony Road, Shaikpet, Hyderabad. The clinic is accessible to families from Manikonda, Tolichowki, Raidurg, Puppalguda, Film Nagar, Jubilee Hills, and nearby localities."
    },
    {
      id: 8,
      question: "When should I take my child to the dentist immediately?",
      answer: "Arrange a prompt dental assessment if your child experiences persistent toothache, facial swelling, bleeding following an injury, a broken tooth, or signs of dental infection. Facial swelling accompanied by fever or difficulty swallowing or breathing requires urgent medical attention. Do not wait for a routine six-month appointment when concerning symptoms appear."
    }
  ];

  return (
    <div className="page-wrapper blog-detail-page">
      {/* Breadcrumb Header */}
      <section className="bg-light py-3 border-bottom">
        <div className="container">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb mb-0 bg-transparent p-0" style={{ fontSize: '14px' }}>
              <li className="breadcrumb-item">
                <Link to="/" style={{ color: '#0284c7', textDecoration: 'none' }}>
                  <i className="fa-solid fa-house mr-1"></i> Home
                </Link>
              </li>
              <li className="breadcrumb-item">
                <Link to="/blog" style={{ color: '#0284c7', textDecoration: 'none' }}>
                  Blog
                </Link>
              </li>
              <li className="breadcrumb-item active text-truncate" aria-current="page" style={{ maxWidth: '340px', color: '#475569' }}>
                Importance of Regular Dental Checkups for Children
              </li>
            </ol>
          </nav>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container py-5">
        <div className="row">
          {/* Article Main Content */}
          <div className="col-lg-8 col-md-12">
            <article className="blog-post text-left">
              <header className="mb-4">
                <span className="badge badge-primary px-3 py-2 mb-2" style={{ backgroundColor: '#e0f2fe', color: '#0284c7', borderRadius: '20px', fontSize: '13px', fontWeight: 600 }}>
                  Pediatric Dentistry
                </span>
                <h1 className="font-weight-bold mt-2 mb-3 text-left" style={{ color: '#0b2545', fontSize: '2.2rem', lineHeight: 1.25 }}>
                  Importance of Regular Dental Checkups for Children: A Parent&apos;s Guide
                </h1>
                <div className="d-flex flex-wrap align-items-center text-muted mb-3" style={{ fontSize: '14px', gap: '8px 16px' }}>
                  <span>
                    <i className="fa-solid fa-user-doctor mr-1 text-primary" style={{ marginRight: '4px' }}></i> Dr. Susheel Kumar
                  </span>
                  <span>
                    <i className="fa-regular fa-clock mr-1 text-primary" style={{ marginRight: '4px' }}></i> 7 min read
                  </span>
                  <span>
                    <i className="fa-regular fa-calendar-check mr-1 text-primary" style={{ marginRight: '4px' }}></i> December 9, 2026
                  </span>
                </div>
              </header>

              {/* Featured Image */}
              <div className="mb-4 rounded overflow-hidden shadow-sm">
                <img
                  src="/images/childrens-dental-checkup-hyderabad.webp"
                  alt="Children's dental checkup at Simply Smilez Dental Clinic in Shaikpet, Hyderabad"
                  className="img-fluid w-100"
                  style={{ maxHeight: '420px', objectFit: 'cover' }}
                />
              </div>

              {/* Table of Contents */}
              <div className="my-4 p-4 rounded text-left" style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                <h5 className="font-weight-bold mb-3 text-left" style={{ color: '#0f172a' }}>
                  <i className="fa-solid fa-list-ul mr-2 text-primary" style={{ marginRight: '8px' }}></i> Table of Contents
                </h5>
                <ul className="list-unstyled mb-0" style={{ lineHeight: 2 }}>
                  <li><a href="#introduction" style={{ color: '#0284c7', textDecoration: 'none' }}>1. Introduction</a></li>
                  <li><a href="#what-are-checkups" style={{ color: '#0284c7', textDecoration: 'none' }}>2. What Are Regular Dental Checkups for Children?</a></li>
                  <li><a href="#why-important" style={{ color: '#0284c7', textDecoration: 'none' }}>3. Why Are Regular Dental Checkups Important for Children?</a></li>
                  <li><a href="#first-visit" style={{ color: '#0284c7', textDecoration: 'none' }}>4. When Should Children First Visit a Dentist?</a></li>
                  <li><a href="#what-happens" style={{ color: '#0284c7', textDecoration: 'none' }}>5. What Happens During a Children&apos;s Dental Checkup?</a></li>
                  <li><a href="#common-problems" style={{ color: '#0284c7', textDecoration: 'none' }}>6. Common Dental Problems in Children</a></li>
                  <li><a href="#home-care" style={{ color: '#0284c7', textDecoration: 'none' }}>7. How Parents Can Maintain Children&apos;s Oral Health</a></li>
                  <li><a href="#pediatric-care-hyderabad" style={{ color: '#0284c7', textDecoration: 'none' }}>8. Why Choose Professional Pediatric Dental Care in Hyderabad?</a></li>
                  <li><a href="#faqs" style={{ color: '#0284c7', textDecoration: 'none' }}>9. Frequently Asked Questions</a></li>
                  <li><a href="#conclusion" style={{ color: '#0284c7', textDecoration: 'none' }}>10. Conclusion</a></li>
                </ul>
              </div>

              {/* Introduction */}
              <section id="introduction" className="mt-4 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Introduction
                </h2>
                <div className="lead mb-4 p-4 rounded text-left" style={{ backgroundColor: '#f0f9ff', borderLeft: '4px solid #0284c7', color: '#0369a1', fontSize: '1.08rem' }}>
                  A child&apos;s healthy smile begins with good oral hygiene and regular dental checkups. Regular dental checkups for children help detect cavities early, prevent gum problems, monitor tooth development, and establish healthy dental habits from an early age. Visiting a dentist every six months, or as recommended based on the child&apos;s dental health, can help prevent minor concerns from becoming more complicated problems.
                </div>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Many parents in Hyderabad assume that dental visits are necessary only when children experience toothaches. However, preventive dental care is equally important, even when a child&apos;s teeth appear perfectly healthy.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  At <Link to="/" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}>Simply Smilez Dental Clinic</Link>, Shaikpet, Hyderabad, pediatric dental care focuses on protecting developing teeth and helping parents understand their children&apos;s changing oral health needs.
                </p>
              </section>

              {/* What Are Regular Dental Checkups */}
              <section id="what-are-checkups" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  What Are Regular Dental Checkups for Children?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Regular dental checkups are professional examinations that help assess a child&apos;s teeth, gums, bite, and overall oral development. Unlike emergency dental visits, routine examinations focus on prevention, early diagnosis, and maintaining healthy teeth throughout childhood.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  A typical children&apos;s dental checkup may include:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li>Examining baby teeth and emerging permanent teeth.</li>
                  <li>Checking for cavities, plaque, and gum inflammation.</li>
                  <li>Evaluating bite alignment and jaw development.</li>
                  <li>Assessing brushing and flossing habits.</li>
                  <li>Recommending professional fluoride treatment when appropriate.</li>
                  <li>Checking whether dental sealants may benefit the child.</li>
                  <li>Providing parents with dietary and oral hygiene guidance.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  These examinations help dentists develop preventive care plans according to each child&apos;s age and dental health. For more information, explore <Link to="/services/pediatric-dentistry" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}>pediatric dentistry in Hyderabad</Link>.
                </p>
              </section>

              {/* Why Important */}
              <section id="why-important" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Why Are Regular Dental Checkups Important for Children?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Regular dental visits offer several important benefits for growing children.
                </p>

                <h3 className="font-weight-bold mt-4 mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.3rem' }}>
                  1. Early Detection of Tooth Decay
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Children are particularly vulnerable to tooth decay because of frequent snacking, sugary drinks, and developing oral hygiene habits. Dental cavities may develop without noticeable pain during their early stages. Routine examinations help dentists identify suspicious areas before the problem progresses. Early treatment can help preserve natural tooth structure and reduce the likelihood of more extensive dental procedures.
                </p>

                <h3 className="font-weight-bold mt-4 mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.3rem' }}>
                  2. Protection of Baby Teeth
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Baby teeth are not simply temporary teeth that parents can afford to overlook. They help children chew properly, develop speech, and maintain space for permanent teeth. Untreated decay or premature tooth loss can sometimes affect the position of developing permanent teeth. Maintaining healthy primary teeth is therefore an important part of childhood dental care.
                </p>

                <h3 className="font-weight-bold mt-4 mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.3rem' }}>
                  3. Prevention of Gum Problems
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Plaque accumulation around teeth can cause gum inflammation, redness, and bleeding. Regular dental examinations help identify early signs of gum problems and provide guidance on proper brushing techniques. Professional cleaning may also be recommended when necessary.
                </p>

                <h3 className="font-weight-bold mt-4 mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.3rem' }}>
                  4. Monitoring Permanent Tooth Development
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  As children grow, their permanent teeth gradually replace baby teeth. Dentists monitor tooth eruption, spacing, alignment, and bite development. Identifying potential concerns early can help determine whether observation or an orthodontic evaluation is appropriate.
                </p>

                <h3 className="font-weight-bold mt-4 mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.3rem' }}>
                  5. Building Positive Dental Habits
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Children who become familiar with dental visits early may develop a more positive attitude toward oral healthcare. Regular appointments also help parents reinforce brushing, flossing, healthy eating, and other preventive habits.
                </p>
              </section>

              {/* First Visit */}
              <section id="first-visit" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  When Should Children First Visit a Dentist?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  The American Academy of Pediatric Dentistry recommends scheduling a child&apos;s first dental visit when the first tooth appears and no later than the first birthday. After the initial visit, a checkup approximately every six months is a common recommendation. However, children with a higher risk of cavities or other dental concerns may require more frequent appointments.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Parents should not wait for their children to complain about pain before arranging their first dental examination.
                </p>
              </section>

              {/* What Happens During a Checkup */}
              <section id="what-happens" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  What Happens During a Children&apos;s Dental Checkup?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  A routine pediatric dental appointment generally involves several steps:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li><strong>Medical and dental history:</strong> The dentist discusses the child&apos;s health, previous dental concerns, eating habits, and oral hygiene routine.</li>
                  <li><strong>Dental examination:</strong> The teeth, gums, tongue, bite, and developing permanent teeth are assessed.</li>
                  <li><strong>Cavity and gum assessment:</strong> The dentist checks for tooth decay, plaque accumulation, and signs of gum inflammation.</li>
                  <li><strong>Preventive recommendations:</strong> Fluoride applications, dental sealants, or professional cleaning may be suggested depending on the child&apos;s needs.</li>
                  <li><strong>Parent guidance:</strong> Parents receive practical advice about brushing, flossing, nutrition, and habits such as thumb sucking.</li>
                  <li><strong>Follow-up planning:</strong> The dentist recommends an appropriate schedule for future examinations.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Not every child requires the same treatment. Recommendations depend on age, dental condition, cavity risk, and individual development.
                </p>
              </section>

              {/* Common Dental Problems */}
              <section id="common-problems" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Common Dental Problems in Children
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Understanding common childhood dental concerns helps parents recognize when professional attention may be needed:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li><strong>Dental cavities:</strong> Often associated with frequent sugar consumption and inadequate oral hygiene.</li>
                  <li><strong>Tooth sensitivity:</strong> Children may experience discomfort when consuming cold, hot, or sweet foods.</li>
                  <li><strong>Gum inflammation:</strong> Plaque accumulation can cause swollen or bleeding gums.</li>
                  <li><strong>Early tooth loss:</strong> Losing a baby tooth prematurely may sometimes affect the space available for permanent teeth.</li>
                  <li><strong>Misaligned teeth:</strong> Crowding, crossbite, and other bite concerns may become noticeable as children grow.</li>
                  <li><strong>Dental injuries:</strong> Falls and sports-related accidents can damage primary or permanent teeth.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Persistent toothache, facial swelling, dental injuries, or visible infection should be assessed promptly rather than waiting for the next routine appointment.
                </p>
              </section>

              {/* Home Care */}
              <section id="home-care" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  How Parents Can Maintain Children&apos;s Oral Health Between Visits
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Dental checkups are important, but daily home care plays an equally significant role. Parents can support their children&apos;s oral health by following these practices:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li>Brush twice daily using a soft-bristled toothbrush and age-appropriate fluoride toothpaste.</li>
                  <li>Supervise brushing until children can clean their teeth effectively.</li>
                  <li>Introduce flossing when adjacent teeth touch.</li>
                  <li>Limit frequent consumption of sweets, sticky snacks, and sugary beverages.</li>
                  <li>Encourage water instead of sugary drinks between meals.</li>
                  <li>Avoid putting infants to bed with bottles containing milk or sweetened drinks.</li>
                  <li>Encourage children to wear suitable mouthguards during contact sports.</li>
                  <li>Discourage prolonged thumb sucking or pacifier habits through age-appropriate guidance.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Hyderabad&apos;s warm climate makes adequate water intake particularly important for general well-being. Water should remain the preferred everyday drink rather than sugary beverages.
                </p>
              </section>

              {/* Pediatric Dental Care in Hyderabad */}
              <section id="pediatric-care-hyderabad" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Why Choose Professional Pediatric Dental Care in Hyderabad?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Children&apos;s teeth and jaws are continuously developing. Therefore, dental care should be tailored to their age, oral health, and individual requirements. A pediatric dental professional can identify developing concerns, recommend suitable preventive treatments, and guide parents through different stages of dental development.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  At <Link to="/" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}>Simply Smilez Dental Clinic</Link>, Shaikpet, Hyderabad, pediatric dental services include:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li>Children&apos;s routine dental examinations.</li>
                  <li>Preventive pediatric dentistry.</li>
                  <li>Professional fluoride treatments.</li>
                  <li>Dental sealants.</li>
                  <li>Children&apos;s dental fillings.</li>
                  <li>Pediatric root canal treatment when clinically indicated.</li>
                  <li>Pediatric dental crowns.</li>
                  <li>Early orthodontic evaluations.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Parents can also explore the clinic&apos;s <Link to="/all-services" style={{ color: '#0284c7', textDecoration: 'underline' }}>complete range of dental services</Link>. The clinic has a pediatric dental specialist, <strong><Link to="/doctor/dr-susheel-kumar" style={{ color: '#0284c7', textDecoration: 'underline' }}>Dr. Susheel Kumar</Link></strong>, with qualifications in Pediatric and Preventive Dentistry.
                </p>

                <h3 className="font-weight-bold mt-4 mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.35rem' }}>
                  Conveniently Located for Families Across Hyderabad
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Simply Smilez Dental Clinic is located at P.V. Reddy Complex, 1st Floor, Dwaraka Nagar Colony, O.U. Colony Road, Shaikpet, Hyderabad &ndash; 500008. The clinic is conveniently accessible to families from:
                </p>
                <div className="row mb-3">
                  <div className="col-sm-6">
                    <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px', marginBottom: 0 }}>
                      <li>Shaikpet</li>
                      <li>O.U. Colony</li>
                      <li>Manikonda</li>
                      <li>Tolichowki</li>
                    </ul>
                  </div>
                  <div className="col-sm-6">
                    <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px', marginBottom: 0 }}>
                      <li>Raidurg</li>
                      <li>Puppalguda</li>
                      <li>Film Nagar</li>
                      <li>Jubilee Hills</li>
                    </ul>
                  </div>
                </div>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Choosing regular professional dental care helps parents stay informed about their children&apos;s oral health and make appropriate decisions at every stage of development.
                </p>
              </section>

              {/* FAQs Section */}
              <section id="faqs" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-4 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Frequently Asked Questions About Children&apos;s Dental Checkups
                </h2>
                <div className="accordion">
                  {faqs.map((faq) => {
                    const isOpen = openFaqId === faq.id;
                    return (
                      <div key={faq.id} className="card mb-3 border shadow-sm" style={{ borderRadius: '10px', overflow: 'hidden' }}>
                        <button
                          type="button"
                          onClick={() => toggleFaq(faq.id)}
                          className="card-header bg-white text-left d-flex justify-content-between align-items-center w-100 border-0 py-3 px-4"
                          style={{ cursor: 'pointer', outline: 'none' }}
                          aria-expanded={isOpen}
                        >
                          <span className="font-weight-bold" style={{ color: '#0f172a', fontSize: '16px' }}>
                            {faq.id}. {faq.question}
                          </span>
                          <i className={`fa-solid fa-chevron-${isOpen ? 'up' : 'down'} text-primary ml-2`}></i>
                        </button>
                        {isOpen && (
                          <div className="card-body bg-light px-4 py-3 text-left" style={{ fontSize: '15.5px', lineHeight: 1.65, color: '#334155' }}>
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Give Your Child a Healthy Smile & Conclusion */}
              <section id="conclusion" className="mt-5 text-left">
                <div className="p-4 rounded mb-4 text-left" style={{ backgroundColor: '#f0f9ff', border: '1px solid #bae6fd' }}>
                  <h3 className="font-weight-bold mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.4rem' }}>
                    Give Your Child a Healthy Smile with Simply Smilez Dental Clinic, Hyderabad
                  </h3>
                  <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                    Looking for reliable dental care for your child in Hyderabad? Simply Smilez Dental Clinic in Shaikpet provides pediatric dental care focused on prevention, early diagnosis, and healthy dental development. From routine dental checkups and cavity assessments to fluoride treatments, dental sealants, children&apos;s fillings, and early orthodontic evaluations, the clinic offers dental services based on individual needs.
                  </p>
                  <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                    The clinic welcomes families from Shaikpet, O.U. Colony, Manikonda, Tolichowki, Raidurg, Puppalguda, Film Nagar, and Jubilee Hills. Make your child&apos;s oral health a priority with regular dental checkups.
                  </p>
                  <p className="mb-0" style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                    <Link to="/contact" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}>Visit Simply Smilez Dental Clinic</Link> to book an appointment.
                  </p>
                </div>

                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Conclusion
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Regular dental checkups are an essential part of maintaining healthy teeth and gums throughout childhood. They help identify cavities early, protect baby teeth, monitor permanent tooth development, and encourage positive oral hygiene habits.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Parents should not wait until their children experience tooth pain to seek professional dental care. Scheduling routine examinations and following preventive dental advice can make a meaningful difference to a child&apos;s oral health.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  If you live in Shaikpet, O.U. Colony, Manikonda, Tolichowki, Raidurg, Puppalguda, Film Nagar, or Jubilee Hills, consider scheduling your child&apos;s dental examination at Simply Smilez Dental Clinic, Hyderabad. Start early, stay consistent, and give your child the foundation for a healthy smile.
                </p>

                {/* Call to Action Box */}
                <div className="p-4 rounded mt-4 text-center text-white" style={{ background: 'linear-gradient(135deg, #0b2545 0%, #134e7c 100%)', borderRadius: '16px' }}>
                  <h4 className="text-white font-weight-bold mb-2">Schedule Your Child&apos;s Dental Checkup Today!</h4>
                  <p className="mb-3" style={{ fontSize: '15px', color: '#cbd5e1' }}>
                    Visit Dr. Susheel Kumar at Simply Smilez Dental Clinic in Shaikpet, Hyderabad for gentle, preventive pediatric dental care.
                  </p>
                  <div className="d-flex flex-wrap justify-content-center gap-2" style={{ gap: '10px' }}>
                    <Link to="/contact" className="btn btn-warning px-4 py-2 font-weight-bold text-dark" style={{ borderRadius: '25px' }}>
                      <i className="fa-regular fa-calendar-check mr-1" style={{ marginRight: '6px' }}></i> Book Appointment
                    </Link>
                    <a
                      href="https://api.whatsapp.com/send?phone=917799376656&text=Hi%2C%20I%20would%20like%20to%20book%20a%20children%27s%20dental%20checkup%20at%20Simply%20Smilez%20Dental%20Clinic."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-success px-4 py-2 font-weight-bold"
                      style={{ borderRadius: '25px' }}
                    >
                      <i className="fa-brands fa-whatsapp mr-1" style={{ marginRight: '6px' }}></i> Chat on WhatsApp
                    </a>
                  </div>
                </div>
              </section>
            </article>
          </div>

          {/* Right Sidebar */}
          <div className="col-lg-4 col-md-12 mt-4 mt-lg-0 text-left">
            <div className="sticky-top" style={{ top: 100 }}>
              {/* Doctor Card - Dr. Susheel */}
              <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                <img src="/images/susheel2.webp" className="card-img-top" alt="Dr. Susheel Kumar Pediatric Dentist Hyderabad" />
                <div className="card-body text-left p-4">
                  <span className="badge badge-primary px-2 py-1 mb-2" style={{ backgroundColor: '#e0f2fe', color: '#0284c7', fontSize: '12px' }}>
                    Pediatric Dentist
                  </span>
                  <h4 className="card-title font-weight-bold mb-1 text-left" style={{ color: '#0b2545' }}>Dr. Susheel Kumar</h4>
                  <p className="card-text text-muted mb-3 text-left" style={{ fontSize: '14px' }}>
                    BDS, MDS in Pediatric &amp; Preventive Dentistry. Expert in child dental development, preventive care, and gentle dental checkups.
                  </p>
                  <Link to="/doctor/dr-susheel-kumar" className="btn btn-outline-primary btn-block font-weight-bold" style={{ borderRadius: '25px', fontSize: '14px' }}>
                    View Profile
                  </Link>
                </div>
              </div>

              {/* Service Card */}
              <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                <img src="/images/pedia2.webp" className="card-img-top" alt="Pediatric Dentistry in Hyderabad" />
                <div className="card-body text-left p-4">
                  <h5 className="card-title font-weight-bold mb-2 text-left" style={{ color: '#0b2545' }}>Pediatric Dentistry</h5>
                  <p className="card-text text-muted text-left" style={{ fontSize: '14px' }}>
                    Preventive dental checkups, fluoride treatments, sealants, and gentle care for kids and teens.
                  </p>
                  <Link to="/services/pediatric-dentistry" className="btn btn-primary btn-block font-weight-bold" style={{ borderRadius: '25px', fontSize: '14px', background: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)', border: 'none' }}>
                    Explore Pediatric Dentistry
                  </Link>
                </div>
              </div>

              {/* Clinic Info Box */}
              <div className="p-4 rounded shadow-sm text-left text-white" style={{ background: 'linear-gradient(135deg, #0b2545 0%, #134e7c 100%)', borderRadius: '16px' }}>
                <h5 className="text-white font-weight-bold mb-3 text-left">Simply Smilez Dental Clinic</h5>
                <p className="mb-3 text-left" style={{ fontSize: '14px', color: '#cbd5e1' }}>
                  <i className="fa-solid fa-location-dot mr-2 text-warning" style={{ marginRight: '8px' }}></i>
                  <a href="https://maps.app.goo.gl/wvkijcKcuaGCoHTq9" target="_blank" rel="noopener noreferrer" className="text-white" style={{ textDecoration: 'none' }}>
                    P.V. Reddy Complex 1st Floor, Dwaraka Nagar Colony, O.U Colony Road, Shaikpet, Hyderabad, 500008
                  </a>
                </p>
                <p className="mb-3 text-left font-weight-bold" style={{ fontSize: '1.05rem' }}>
                  <i className="fa-solid fa-phone mr-2 text-warning" style={{ marginRight: '8px' }}></i>
                  <a href="tel:+917799376656" className="text-white">+91 77993 76656</a> / <a href="tel:+919603338904" className="text-white">+91 96033 38904</a>
                </p>
                <p className="mb-3 text-left" style={{ fontSize: '13.5px', color: '#cbd5e1' }}>
                  <i className="fa-regular fa-clock mr-2 text-warning" style={{ marginRight: '8px' }}></i>
                  Mon &ndash; Sat: 10:00am &ndash; 8:30pm<br />
                  <span style={{ paddingLeft: '22px' }}>Sun: 10:30am &ndash; 1:00pm</span>
                </p>
                <Link to="/contact" className="btn btn-warning btn-block font-weight-bold text-dark" style={{ borderRadius: '25px', fontSize: '14px' }}>
                  Book Appointment Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
