'use client';

import React, { useEffect, useState } from 'react';
import Link from '../../components/Link';

export default function ClearAestheticAlternativesTeensBlogPage() {
  const [openFaqId, setOpenFaqId] = useState<number | null>(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const toggleFaq = (id: number) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const faqs = [
    {
      id: 1,
      question: "What is the best alternative to traditional metal braces for teenagers?",
      answer: "Clear aligners such as Invisalign Teen and ceramic braces are commonly considered aesthetic alternatives. The appropriate option depends on the teenager's tooth alignment, bite and orthodontic requirements."
    },
    {
      id: 2,
      question: "Is Invisalign suitable for teenagers?",
      answer: "Yes, Invisalign Teen may be suitable for selected teenagers with permanent teeth and certain alignment concerns. An orthodontist must evaluate dental development and treatment requirements before recommending it."
    },
    {
      id: 3,
      question: "Are clear aligners better than traditional braces?",
      answer: "Neither option is universally better. Clear aligners offer a removable and discreet treatment approach, while traditional braces can be suitable for a broader range of orthodontic problems. Treatment suitability depends on the individual case."
    },
    {
      id: 4,
      question: "Can teenagers eat normally with Invisalign?",
      answer: "Yes. Invisalign aligners are removed before eating and drinking anything other than water. Teenagers should brush their teeth before putting the aligners back in."
    },
    {
      id: 5,
      question: "Where can I find Invisalign Teen treatment in Hyderabad?",
      answer: "Simply Smilez Dental Clinic in Shaikpet, Hyderabad, offers Invisalign Teen consultations and orthodontic treatment options. The clinic welcomes patients from nearby areas including Manikonda, Tolichowki, Jubilee Hills and Gachibowli."
    },
    {
      id: 6,
      question: "How do I know whether my teenager needs braces or clear aligners?",
      answer: "An orthodontic examination is the best way to determine whether treatment is necessary and which option is suitable. The orthodontist will evaluate tooth position, bite alignment and dental development."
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
                Clear Aesthetic Alternatives to Braces for Teens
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
                  Teen Orthodontics
                </span>
                <h1 className="font-weight-bold mt-2 mb-3 text-left" style={{ color: '#0b2545', fontSize: '2.2rem', lineHeight: 1.25 }}>
                  Who Near Me Specializes in Clear, Aesthetic Alternatives to Traditional Braces for Teens?
                </h1>
                <div className="d-flex flex-wrap align-items-center text-muted mb-3" style={{ fontSize: '14px', gap: '8px 16px' }}>
                  <span>
                    <i className="fa-solid fa-user-doctor mr-1 text-primary" style={{ marginRight: '4px' }}></i> Simply Smilez Dental
                  </span>
                  <span>
                    <i className="fa-regular fa-clock mr-1 text-primary" style={{ marginRight: '4px' }}></i> 6 min read
                  </span>
                  <span>
                    <i className="fa-regular fa-calendar-check mr-1 text-primary" style={{ marginRight: '4px' }}></i> December 1, 2026
                  </span>
                </div>
              </header>

              {/* Featured Image */}
              <div className="mb-4 rounded overflow-hidden shadow-sm bg-light text-center">
                <img
                  src="/images/clear-aligners-for-teens-hyderabad.webp"
                  alt="Clear Aligners for Teens in Hyderabad | Dr. Susheel Kumar at Simply Smilez Dental"
                  className="img-fluid w-100"
                  style={{ maxHeight: '600px', objectFit: 'contain' }}
                />
              </div>

              {/* Lead Paragraphs */}
              <div className="lead mb-4 p-4 rounded text-left" style={{ backgroundColor: '#f0f9ff', borderLeft: '4px solid #0284c7', color: '#0369a1', fontSize: '1.08rem' }}>
                Teenage years are an important time for developing confidence, and having a beautiful, healthy smile can make a positive difference. However, many teenagers feel uncomfortable about wearing traditional metal braces because of their noticeable appearance. This is why more parents and teenagers are exploring clear, aesthetic alternatives to conventional braces.
              </div>

              <p className="text-left" style={{ fontSize: '16.5px', lineHeight: 1.7, color: '#334155' }}>
                If you are searching for an orthodontist who specializes in clear alternatives to traditional braces for teens in Hyderabad, <Link to="/" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}>Simply Smilez Dental Clinic in Shaikpet</Link> offers <Link to="/services/invisalign-teens-hyderabad" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}>Invisalign Teen and personalized orthodontic treatment</Link> options to help teenagers achieve better tooth alignment with a more discreet approach.
              </p>
              <p className="text-left" style={{ fontSize: '16.5px', lineHeight: 1.7, color: '#334155' }}>
                Let&apos;s explore the available options and understand which treatment may be suitable for your teenager.
              </p>

              {/* Table of Contents */}
              <div className="my-4 p-4 rounded text-left" style={{ backgroundColor: '#f8fafc', border: '1px solid #e2e8f0' }}>
                <h5 className="font-weight-bold mb-3 text-left" style={{ color: '#0f172a' }}>
                  <i className="fa-solid fa-list-ul mr-2 text-primary" style={{ marginRight: '8px' }}></i> Table of Contents
                </h5>
                <ul className="list-unstyled mb-0" style={{ lineHeight: 2 }}>
                  <li><a href="#why-alternatives" style={{ color: '#0284c7', textDecoration: 'none' }}>1. Why Are Teenagers Looking for Alternatives to Traditional Braces?</a></li>
                  <li><a href="#clear-alternatives" style={{ color: '#0284c7', textDecoration: 'none' }}>2. What Are the Clear and Aesthetic Alternatives to Traditional Braces for Teens?</a></li>
                  <li><a href="#comparison-table" style={{ color: '#0284c7', textDecoration: 'none' }}>3. Invisalign Teen vs Traditional Metal Braces: What&apos;s the Difference?</a></li>
                  <li><a href="#right-candidate" style={{ color: '#0284c7', textDecoration: 'none' }}>4. Is Your Teenager the Right Candidate for Invisalign?</a></li>
                  <li><a href="#specialist-hyderabad" style={{ color: '#0284c7', textDecoration: 'none' }}>5. Where Can You Find a Specialist for Clear Braces Alternatives for Teens in Hyderabad?</a></li>
                  <li><a href="#why-simply-smilez" style={{ color: '#0284c7', textDecoration: 'none' }}>6. Why Consider Simply Smilez Dental for Teen Orthodontic Treatment?</a></li>
                  <li><a href="#faqs" style={{ color: '#0284c7', textDecoration: 'none' }}>7. Frequently Asked Questions</a></li>
                </ul>
              </div>

              {/* Section 1 */}
              <section id="why-alternatives" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Why Are Teenagers Looking for Alternatives to Traditional Braces?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Traditional metal braces have been used successfully for many years to correct crooked teeth, overcrowding, spacing and bite-related problems. However, some teenagers may feel self-conscious about wearing visible metal brackets, particularly during school activities, photographs, social gatherings and other everyday interactions.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Common reasons parents and teenagers explore aesthetic orthodontic treatments include:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li><strong>Appearance:</strong> Teenagers may prefer a less noticeable orthodontic option.</li>
                  <li><strong>Comfort:</strong> Some alternatives avoid the brackets and wires associated with conventional braces.</li>
                  <li><strong>Convenience:</strong> Removable aligners can make eating and oral hygiene easier.</li>
                  <li><strong>Confidence:</strong> Discreet orthodontic options may help teenagers feel more comfortable during treatment.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Fortunately, traditional metal braces are not the only orthodontic option available today.
                </p>
              </section>

              {/* Section 2 */}
              <section id="clear-alternatives" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  What Are the Clear and Aesthetic Alternatives to Traditional Braces for Teens?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Depending on the teenager&apos;s dental development, alignment concerns and bite condition, an orthodontist may recommend different treatment options. Here are some commonly considered alternatives.
                </p>

                <h3 className="font-weight-bold mt-4 mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.35rem' }}>
                  1. Invisalign Teen &ndash; Clear Aligners for Teenagers
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  <Link to="/services/invisalign-teens-hyderabad" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}>Invisalign Teen</Link> is one of the options available for teenagers who want a more discreet way to straighten their teeth. It uses a series of custom-made, transparent, removable aligners designed to gradually move teeth into their planned positions. Unlike traditional metal braces, clear aligners do not use visible metal brackets or wires.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Benefits of Invisalign Teen include:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li>Nearly invisible appearance during everyday activities.</li>
                  <li>Removable design for eating and brushing.</li>
                  <li>No metal brackets or wires.</li>
                  <li>Easier access to teeth during regular brushing and flossing.</li>
                  <li>Custom-made aligners designed according to individual orthodontic requirements.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  However, aligners must be worn consistently as instructed by the orthodontist. Teenagers also need to maintain good oral hygiene and attend regular follow-up appointments. Invisalign Teen may be suitable for selected cases involving crowded teeth, spacing and certain bite concerns. More complex orthodontic problems may require traditional braces or another treatment approach.
                </p>

                <h3 className="font-weight-bold mt-4 mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.35rem' }}>
                  2. Ceramic Braces &ndash; A Less Noticeable Fixed Option
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Ceramic braces work similarly to traditional metal braces, but they use tooth-coloured or translucent brackets. Because the brackets blend more closely with natural teeth, they are generally less noticeable than conventional metal braces.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Potential advantages include:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li>More discreet appearance than metal braces.</li>
                  <li>Fixed treatment that does not depend on removing and reinserting aligners.</li>
                  <li>Ability to address many orthodontic alignment concerns.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Ceramic braces may be an option for teenagers who want a less noticeable fixed orthodontic treatment.
                </p>

                <h3 className="font-weight-bold mt-4 mb-2 text-left" style={{ color: '#0b2545', fontSize: '1.35rem' }}>
                  3. Traditional Braces &ndash; An Effective Option for Many Orthodontic Cases
                </h3>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Although many teenagers prefer aesthetic alternatives, <Link to="/services/braces" style={{ color: '#0284c7', textDecoration: 'underline' }}>traditional braces</Link> continue to be an important orthodontic treatment. They use brackets and wires to gradually correct tooth positioning and bite problems. For certain complex alignment concerns, conventional braces may offer greater control over specific tooth movements. The right treatment should always be selected according to the teenager&apos;s individual dental needs rather than appearance alone.
                </p>
              </section>

              {/* Section 3 - Comparison Table */}
              <section id="comparison-table" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Invisalign Teen vs Traditional Metal Braces: What&apos;s the Difference?
                </h2>
                <div className="table-responsive my-3">
                  <table className="table table-bordered table-striped mb-0" style={{ fontSize: '15.5px' }}>
                    <thead style={{ backgroundColor: '#0b2545', color: '#ffffff' }}>
                      <tr>
                        <th scope="col" className="p-3">Feature</th>
                        <th scope="col" className="p-3">Invisalign Teen</th>
                        <th scope="col" className="p-3">Metal Braces</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="p-3 font-weight-bold">Appearance</td>
                        <td className="p-3">Transparent aligners</td>
                        <td className="p-3">Visible metal brackets</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-weight-bold">Removable</td>
                        <td className="p-3">Yes</td>
                        <td className="p-3">No</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-weight-bold">Eating</td>
                        <td className="p-3">Remove before meals</td>
                        <td className="p-3">Food restrictions may apply</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-weight-bold">Oral hygiene</td>
                        <td className="p-3">Remove for brushing and flossing</td>
                        <td className="p-3">Requires additional cleaning</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-weight-bold">Compliance</td>
                        <td className="p-3">Requires consistent wear</td>
                        <td className="p-3">Fixed to teeth</td>
                      </tr>
                      <tr>
                        <td className="p-3 font-weight-bold">Suitability</td>
                        <td className="p-3">Selected orthodontic cases</td>
                        <td className="p-3">A wide range of orthodontic cases</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-3" style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Both options can help improve tooth alignment. An orthodontist must assess the teenager&apos;s teeth, bite and dental development before recommending treatment.
                </p>
              </section>

              {/* Section 4 */}
              <section id="right-candidate" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Is Your Teenager the Right Candidate for Invisalign?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Not every teenager is automatically suitable for clear aligner treatment. An orthodontic consultation can help determine whether Invisalign Teen is appropriate. Your teenager may benefit from an assessment if they have:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li>Crowded or overlapping teeth.</li>
                  <li>Gaps between teeth.</li>
                  <li>Crooked or rotated teeth.</li>
                  <li>Certain overbite or underbite concerns.</li>
                  <li>Teeth that have shifted following previous orthodontic treatment.</li>
                  <li>A preference for a discreet alternative to metal braces.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  The orthodontist will also evaluate whether the teenager has sufficient permanent tooth eruption and can follow the required aligner-wearing routine. Consistency is particularly important because removable aligners only work as planned when worn according to the prescribed schedule.
                </p>
              </section>

              {/* Section 5 */}
              <section id="specialist-hyderabad" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Where Can You Find a Specialist for Clear Braces Alternatives for Teens in Hyderabad?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  If you are searching online for someone near you who specializes in clear, aesthetic alternatives to traditional braces for teenagers, choosing a clinic with orthodontic experience is important.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  <Link to="/" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'underline' }}>Simply Smilez Dental Clinic, Shaikpet, Hyderabad</Link>, provides orthodontic treatment options for children, teenagers and adults. The clinic offers Invisalign Teen consultations and traditional orthodontic treatment options based on individual dental requirements.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  The orthodontic team includes <strong><Link to="/doctor/dr-ankush-kumar" style={{ color: '#0284c7', textDecoration: 'underline' }}>Dr. Ankush Kumar, MDS</Link></strong> (Orthodontist and Invisalign Provider), who evaluates alignment concerns and helps patients understand their treatment options.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  At Simply Smilez Dental, the focus is on:
                </p>
                <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px' }}>
                  <li>Individual orthodontic assessment.</li>
                  <li>Evaluation of tooth alignment and bite.</li>
                  <li>Clear aligner treatment for suitable teenage patients.</li>
                  <li>Traditional and aesthetic braces options.</li>
                  <li>Personalized treatment planning.</li>
                  <li>Guidance throughout orthodontic treatment.</li>
                </ul>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Whether your teenager needs help with crowded teeth, spacing or other alignment concerns, a professional assessment can help identify an appropriate treatment approach.
                </p>
              </section>

              {/* Section 6 */}
              <section id="why-simply-smilez" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Why Consider Simply Smilez Dental for Teen Orthodontic Treatment?
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Located in Shaikpet, Hyderabad, Simply Smilez Dental Clinic provides dental care for children, teenagers and adults. Parents looking for orthodontic consultations can explore different treatment options based on their child&apos;s dental needs.
                </p>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  The clinic is conveniently accessible to families from:
                </p>
                <div className="row mb-3">
                  <div className="col-sm-6">
                    <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px', marginBottom: 0 }}>
                      <li>Shaikpet</li>
                      <li>Manikonda</li>
                      <li>Tolichowki</li>
                      <li>Jubilee Hills</li>
                      <li>Banjara Hills</li>
                    </ul>
                  </div>
                  <div className="col-sm-6">
                    <ul style={{ fontSize: '16px', lineHeight: 1.8, color: '#334155', paddingLeft: '20px', marginBottom: 0 }}>
                      <li>Mehdipatnam</li>
                      <li>Puppalaguda</li>
                      <li>Film Nagar</li>
                      <li>Gachibowli</li>
                      <li>Narsingi</li>
                    </ul>
                  </div>
                </div>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  If you are considering Invisalign Teen or other aesthetic orthodontic options, the clinic can help you understand the available treatments and their suitability.
                </p>
              </section>

              {/* FAQs Section */}
              <section id="faqs" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-4 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Frequently Asked Questions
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

              {/* Conclusion & Call to Action */}
              <section id="conclusion" className="mt-5 text-left">
                <h2 className="font-weight-bold mb-3 text-left" style={{ color: '#0b2545', fontSize: '1.75rem' }}>
                  Give Your Teenager a More Confident Smile with the Right Orthodontic Care
                </h2>
                <p style={{ fontSize: '16px', lineHeight: 1.7, color: '#334155' }}>
                  Your teenager deserves an orthodontic treatment plan that considers both dental health and personal comfort. If your child feels hesitant about traditional metal braces, clear aligner treatment may be worth exploring. At Simply Smilez Dental Clinic, Shaikpet, Hyderabad, our orthodontic team can help you understand whether Invisalign Teen or another orthodontic solution is appropriate for your teenager.
                </p>
                <div className="mt-3 p-3 rounded bg-white text-left" style={{ border: '1px solid #e0f2fe' }}>
                  <p className="mb-2 text-left" style={{ fontSize: '15px', color: '#1e293b' }}>
                    <strong>Simply Smilez Dental Clinic</strong>
                  </p>
                  <p className="mb-2 text-left" style={{ fontSize: '15px', color: '#1e293b' }}>
                    <strong>Address:</strong> P.V. Reddy Complex, 1st Floor, Dwaraka Nagar Colony, O.U. Colony Road, Shaikpet, Hyderabad &ndash; 500008.
                  </p>
                  <p className="mb-2 text-left" style={{ fontSize: '15px', color: '#1e293b' }}>
                    <strong>Phone:</strong> <a href="tel:+917799376656" style={{ color: '#0284c7', textDecoration: 'underline' }}>+91 77993 76656</a> / <a href="tel:+919603338904" style={{ color: '#0284c7', textDecoration: 'underline' }}>+91 96033 38904</a>
                  </p>
                  <p className="mb-0 text-left" style={{ fontSize: '15px', color: '#1e293b' }}>
                    <strong>Learn More:</strong> Explore our <Link to="/services/invisalign-teens-hyderabad" style={{ color: '#0284c7', textDecoration: 'underline' }}>Invisalign for Teens treatment page</Link> or visit <Link to="/" style={{ color: '#0284c7', textDecoration: 'underline' }}>simplysmilezdental.in</Link>.
                  </p>
                </div>

                {/* Call to Action Box */}
                <div className="p-4 rounded mt-4 text-center text-white" style={{ background: 'linear-gradient(135deg, #0b2545 0%, #134e7c 100%)', borderRadius: '16px' }}>
                  <h4 className="text-white font-weight-bold mb-2">Book an Orthodontic Consultation Today!</h4>
                  <p className="mb-3" style={{ fontSize: '15px', color: '#cbd5e1' }}>
                    Consult our orthodontic team in Shaikpet, Hyderabad to explore Invisalign Teen, ceramic braces, and personalized smile care.
                  </p>
                  <div className="d-flex flex-wrap justify-content-center gap-2" style={{ gap: '10px' }}>
                    <Link to="/contact" className="btn btn-warning px-4 py-2 font-weight-bold text-dark" style={{ borderRadius: '25px' }}>
                      <i className="fa-regular fa-calendar-check mr-1" style={{ marginRight: '6px' }}></i> Book Appointment
                    </Link>
                    <a
                      href="https://api.whatsapp.com/send?phone=917799376656&text=Hi%2C%20I%20would%20like%20to%20book%20an%20Invisalign%20Teen%20consultation%20at%20Simply%20Smilez%20Dental%20Clinic."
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
              {/* Doctor 1 Card - Dr. Ankush */}
              <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                <img src="/images/ankush.webp" className="card-img-top" alt="Dr. Ankush Kumar MDS Orthodontist Hyderabad" />
                <div className="card-body text-left p-4">
                  <span className="badge badge-primary px-2 py-1 mb-2" style={{ backgroundColor: '#e0f2fe', color: '#0284c7', fontSize: '12px' }}>
                    Orthodontist &amp; Implantologist
                  </span>
                  <h4 className="card-title font-weight-bold mb-1 text-left" style={{ color: '#0b2545' }}>Dr. Ankush Kumar</h4>
                  <p className="card-text text-muted mb-3 text-left" style={{ fontSize: '14px' }}>
                    BDS, MDS Orthodontics &amp; Dentofacial Orthopedics. Certified Invisalign Provider &amp; specialist in braces, clear aligners, and dental implants.
                  </p>
                  <Link to="/doctor/dr-ankush-kumar" className="btn btn-outline-primary btn-block font-weight-bold" style={{ borderRadius: '25px', fontSize: '14px' }}>
                    View Profile
                  </Link>
                </div>
              </div>

              {/* Doctor 2 Card - Dr. Susheel */}
              <div className="card border-0 shadow-sm mb-4" style={{ borderRadius: '16px', overflow: 'hidden' }}>
                <img src="/images/susheel2.webp" className="card-img-top" alt="Dr. Susheel Kumar Pediatric Dentist Hyderabad" />
                <div className="card-body text-left p-4">
                  <span className="badge badge-primary px-2 py-1 mb-2" style={{ backgroundColor: '#e0f2fe', color: '#0284c7', fontSize: '12px' }}>
                    Pediatric Dentist
                  </span>
                  <h4 className="card-title font-weight-bold mb-1 text-left" style={{ color: '#0b2545' }}>Dr. Susheel Kumar</h4>
                  <p className="card-text text-muted mb-3 text-left" style={{ fontSize: '14px' }}>
                    BDS, MDS in Pediatric &amp; Preventive Dentistry. Expert in child dental development, microscopic root canals, and gentle preventive care.
                  </p>
                  <Link to="/doctor/dr-susheel-kumar" className="btn btn-outline-primary btn-block font-weight-bold" style={{ borderRadius: '25px', fontSize: '14px' }}>
                    View Profile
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
