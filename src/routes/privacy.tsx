import { createFileRoute } from "@tanstack/react-router";
import { FadeIn } from "@/components/ui/fade-in";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — KDN Creative Solutions" },
      { name: "description", content: "Privacy Policy explaining how KDN Creative Solutions collects, uses, stores, and protects personal information." },
      { property: "og:title", content: "Privacy Policy — KDN Creative Solutions" },
      { property: "og:url", content: "/privacy" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: Privacy,
});

function Privacy() {
  return (
    <div className="bg-surface-muted min-h-screen pt-15 pb-20 sm:pt-10 sm:pb-28">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <FadeIn>
          <div className="rounded-[2.5rem] border border-slate-200/80 bg-white p-8 sm:p-14 shadow-soft">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand">
              Privacy Statement
            </span>

            <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Privacy Policy
            </h1>

            <div className="mt-6 rounded-2xl bg-surface-muted p-5 sm:p-6 border border-slate-100 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs font-medium text-ink-soft">
              <div>
                <span className="block text-xxs font-bold uppercase tracking-wider text-ink-soft/70">Company</span>
                <span className="text-ink font-semibold mt-0.5 block">KDN Creative Solutions</span>
              </div>
              <div>
                <span className="block text-xxs font-bold uppercase tracking-wider text-ink-soft/70">Effective Date</span>
                <span className="text-ink font-semibold mt-0.5 block">1 August 2026</span>
              </div>
              <div>
                <span className="block text-xxs font-bold uppercase tracking-wider text-ink-soft/70">Website</span>
                <a href="https://kdncreativesolutions.com" target="_blank" rel="noopener noreferrer" className="text-brand font-semibold mt-0.5 block hover:underline truncate">
                  kdncreativesolutions.com
                </a>
              </div>
              <div>
                <span className="block text-xxs font-bold uppercase tracking-wider text-ink-soft/70">Email</span>
                <a href="mailto:kdncreativesolutions@gmail.com" className="text-brand font-semibold mt-0.5 block hover:underline truncate">
                  kdncreativesolutions@gmail.com
                </a>
              </div>
              <div>
                <span className="block text-xxs font-bold uppercase tracking-wider text-ink-soft/70">Phone</span>
                <a href="https://wa.me/61423180092" target="_blank" rel="noopener noreferrer" className="text-brand font-semibold mt-0.5 block hover:underline">
                  +61 423 180 092
                </a>
              </div>
            </div>

            <div className="mt-10 space-y-10 text-sm leading-relaxed text-ink-soft">
              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">1. Introduction</h2>
                <p>
                  KDN Creative Solutions (&quot;KDN,&quot; &quot;the Agency,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) is a digital marketing and web development agency based in India, serving clients in India, Australia, Canada, the United Kingdom, and worldwide. This Privacy Policy explains how we collect, use, store, share, and protect personal information when you visit our website at <a href="https://kdncreativesolutions.com" target="_blank" rel="noopener noreferrer" className="text-brand font-medium hover:underline">https://kdncreativesolutions.com</a> (the &quot;Website&quot;), contact us, or engage us for services.
                </p>
                <p>
                  This Policy is designed to align primarily with India&apos;s Digital Personal Data Protection Act, 2023 (&quot;DPDP Act&quot;) and the Information Technology Act, 2000, including the Sensitive Personal Data or Information Rules, as the framework governing KDN as an India-based data fiduciary. Where we handle personal information belonging to individuals in Australia, the United Kingdom, the European Union, or Canada, we also have regard to the Australian Privacy Principles, the UK/EU General Data Protection Regulation (GDPR), and Canada&apos;s Personal Information Protection and Electronic Documents Act (PIPEDA), as applicable.
                </p>
                <p>
                  By using our Website or engaging our services, you agree to the collection and use of your information as described in this Policy. This Policy forms part of, and should be read alongside, our Terms &amp; Conditions.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-bold text-ink">2. Information We Collect</h2>
                <div className="space-y-3 pl-2 sm:pl-4 border-l-2 border-slate-100">
                  <div>
                    <h3 className="font-semibold text-ink">2.1 Information You Provide Directly</h3>
                    <ul className="list-disc space-y-1.5 pl-5 mt-1">
                      <li>Name, company name, and job title</li>
                      <li>Email address and phone number</li>
                      <li>Billing and payment details (processed via third-party payment providers)</li>
                      <li>Project briefs, brand assets, website content, and account access credentials shared for the purpose of delivering services</li>
                      <li>Any other information you choose to include in an enquiry form, email, or during a consultation call</li>
                    </ul>
                  </div>
                  <div className="pt-2">
                    <h3 className="font-semibold text-ink">2.2 Information Collected Automatically</h3>
                    <ul className="list-disc space-y-1.5 pl-5 mt-1">
                      <li>IP address, browser type, device type, and operating system</li>
                      <li>Pages visited, time spent on the Website, and referral source</li>
                      <li>Cookies and similar tracking technologies (see Section 4)</li>
                    </ul>
                  </div>
                  <div className="pt-2">
                    <h3 className="font-semibold text-ink">2.3 Information From Third Parties</h3>
                    <ul className="list-disc space-y-1.5 pl-5 mt-1">
                      <li>Analytics data from tools such as Google Analytics</li>
                      <li>Advertising performance data from platforms such as Google Ads and Meta Ads, where we manage campaigns on your behalf</li>
                      <li>Publicly available business information (for example, from your existing website or public social media profiles) used to prepare a proposal</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">3. How We Use Your Information</h2>
                <p>We use the information we collect for the following purposes:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>To respond to enquiries and provide quotes or proposals</li>
                  <li>To deliver contracted services, including website development, SEO, Google Ads, Meta Ads, social media management, branding, and content creation</li>
                  <li>To process payments and manage invoicing</li>
                  <li>To communicate project updates, request approvals, and provide support</li>
                  <li>To improve our Website, services, and marketing based on usage patterns</li>
                  <li>To send occasional marketing communications, where you have opted in or where otherwise permitted by law, with an option to unsubscribe at any time</li>
                  <li>To comply with legal, tax, and regulatory obligations in India and other applicable jurisdictions</li>
                </ul>
                <p>
                  We do not use your personal information for any purpose that is incompatible with the purposes stated above without first notifying you and, where required by law, obtaining your consent.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">4. Cookies &amp; Tracking Technologies</h2>
                <p>Our Website uses cookies and similar technologies to improve functionality, analyse traffic, and support advertising measurement. Cookies used on our Website may include:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong className="text-ink">Essential cookies</strong> — required for the Website to function correctly</li>
                  <li><strong className="text-ink">Analytics cookies</strong> — such as Google Analytics, used to understand how visitors use our Website</li>
                  <li><strong className="text-ink">Advertising cookies</strong> — such as the Meta Pixel and Google Ads conversion tracking, used to measure and improve our own marketing</li>
                </ul>
                <p>
                  You can control or disable cookies through your browser settings at any time. Disabling certain cookies may affect the functionality of our Website. Where required by applicable law, we will request your consent before placing non-essential cookies.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">5. Sharing of Information</h2>
                <p>KDN Creative Solutions does not sell personal information. We may share information with the following categories of recipients, only as necessary to deliver our services:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li><strong className="text-ink">Service providers and sub-processors</strong> — such as hosting providers, email platforms, payment processors, project management tools, and analytics providers — who process information on our behalf and under appropriate confidentiality and data protection terms</li>
                  <li><strong className="text-ink">Advertising platforms</strong> — such as Google and Meta — where we manage advertising campaigns on your behalf, limited to what is necessary for campaign setup and reporting</li>
                  <li><strong className="text-ink">Professional advisors</strong> — including accountants and legal counsel, where necessary for our business operations</li>
                  <li><strong className="text-ink">Legal and regulatory authorities</strong> — where disclosure is required to comply with applicable law, a court order, or a valid legal process</li>
                  <li><strong className="text-ink">A successor entity</strong> — in the event of a merger, acquisition, or sale of business assets, subject to equivalent privacy protections</li>
                </ul>
                <p>
                  We require third parties who process personal information on our behalf to protect it in accordance with this Policy and applicable data protection law, and to use it only for the purposes we specify.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">6. International Data Transfers</h2>
                <p>
                  As an India-based agency serving clients worldwide, personal information we collect may be stored or processed in India and, where a service provider we use is based elsewhere (for example, cloud hosting, email, or analytics providers with servers outside India), may be transferred to and processed in other countries, including Australia, the United States, the United Kingdom, or the European Union.
                </p>
                <p>
                  Where such transfers occur, we take reasonable steps to ensure the receiving party provides an appropriate standard of data protection consistent with the DPDP Act and, where applicable, mechanisms recognised under the GDPR or other relevant frameworks, such as contractual data protection commitments with our service providers.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">7. Data Retention</h2>
                <p>We retain personal information only for as long as necessary to fulfil the purposes described in this Policy, including:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>For the duration of an active client engagement, plus a reasonable period afterward to support ongoing service, warranty, or legal obligations</li>
                  <li>For financial records, as required under Indian tax and accounting law (typically a minimum of eight years for business records)</li>
                  <li>For marketing contact information, until you unsubscribe or request deletion</li>
                </ul>
                <p>
                  Where information is no longer required, we take reasonable steps to securely delete, anonymise, or archive it in accordance with our internal data retention practices.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">8. Data Security</h2>
                <p>
                  We implement reasonable technical and organisational measures designed to protect personal information against unauthorised access, alteration, disclosure, or destruction, including access controls, secure storage, and confidentiality obligations for our team.
                </p>
                <p>
                  However, no method of transmission over the internet or electronic storage is completely secure. While we work to protect your information, we cannot guarantee absolute security, and any transmission of information to us is at your own risk.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">9. Your Rights</h2>
                <p>Depending on your location, you may have some or all of the following rights in relation to your personal information:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>The right to access the personal information we hold about you</li>
                  <li>The right to correction of inaccurate or incomplete information</li>
                  <li>The right to erasure of your personal information, subject to our legal and contractual retention obligations</li>
                  <li>The right to withdraw consent to marketing communications or optional data processing at any time</li>
                  <li>The right to grievance redressal, including lodging a complaint with us in the first instance</li>
                  <li><strong className="text-ink">For individuals in the EU/UK:</strong> the right to data portability and the right to object to certain processing, under the GDPR</li>
                  <li><strong className="text-ink">For individuals in Australia:</strong> rights available under the Australian Privacy Principles, including access and correction</li>
                  <li><strong className="text-ink">For individuals in Canada:</strong> rights available under PIPEDA, including access to and correction of personal information</li>
                </ul>
                <p>
                  To exercise any of these rights, contact us at <a href="mailto:kdncreativesolutions@gmail.com" className="text-brand font-semibold hover:underline">kdncreativesolutions@gmail.com</a>. We will respond within a reasonable timeframe and in accordance with applicable law, and may need to verify your identity before actioning a request.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">10. Grievance Officer (India)</h2>
                <p>In accordance with the Information Technology Act, 2000 and applicable rules made thereunder, KDN Creative Solutions designates the following contact for grievances relating to personal data:</p>
                <div className="rounded-2xl bg-surface-muted p-5 space-y-1.5 font-medium text-ink">
                  <div>Grievance Contact: KDN Creative Solutions</div>
                  <div>
                    Email:{" "}
                    <a href="mailto:kdncreativesolutions@gmail.com" className="text-brand hover:underline">
                      kdncreativesolutions@gmail.com
                    </a>
                  </div>
                  <div>
                    Phone:{" "}
                    <a href="https://wa.me/61423180092" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                      +61 423 180 092
                    </a>
                  </div>
                </div>
                <p className="text-xs text-ink-soft">We aim to acknowledge grievances within a reasonable timeframe and resolve them as promptly as possible in accordance with applicable law.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">11. Children&apos;s Privacy</h2>
                <p>
                  Our Website and services are intended for businesses and individuals over the age of 18. We do not knowingly collect personal information from children. If we become aware that we have inadvertently collected personal information from a child without appropriate consent, we will take reasonable steps to delete it promptly.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">12. Third-Party Links</h2>
                <p>
                  Our Website may contain links to third-party websites, platforms, or services that are not operated by us, including client websites, social media platforms, and portfolio links. We are not responsible for the privacy practices or content of any third-party website. We encourage you to review the privacy policy of any third-party website you visit.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">13. Marketing Communications</h2>
                <p>
                  Where you have provided your contact details through an enquiry form, consultation, or client relationship, we may send you occasional updates about our services, insights, or offers. You can opt out of marketing communications at any time by using the unsubscribe link included in our emails or by contacting us directly. Opting out of marketing communications does not affect transactional or service-related communications necessary for an active project.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">14. Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time to reflect changes in our practices, services, or legal requirements. The updated Policy will be posted on this page with a revised &quot;Effective Date.&quot; We encourage you to review this Policy periodically. Continued use of our Website or services after changes are posted constitutes acceptance of the updated Policy.
                </p>
              </section>

              <section className="space-y-3 border-t border-slate-100 pt-8">
                <h2 className="font-display text-xl font-bold text-ink">15. Contact Us</h2>
                <p>If you have any questions, concerns, or requests relating to this Privacy Policy or how we handle your personal information, please contact us:</p>
                <div className="rounded-2xl bg-surface-muted p-5 space-y-2 font-medium text-ink">
                  <div>Company: KDN Creative Solutions (India)</div>
                  <div>
                    Website:{" "}
                    <a href="https://kdncreativesolutions.com" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                      https://kdncreativesolutions.com
                    </a>
                  </div>
                  <div>
                    Email:{" "}
                    <a href="mailto:kdncreativesolutions@gmail.com" className="text-brand hover:underline">
                      kdncreativesolutions@gmail.com
                    </a>
                  </div>
                  <div>
                    Phone:{" "}
                    <a href="https://wa.me/61423180092" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">
                      +61 423 180 092
                    </a>
                  </div>
                  <div>Business Hours: Monday – Friday, 9:00 AM – 6:00 PM IST</div>
                </div>
                <p className="text-xs text-ink-soft">We aim to respond to all privacy-related enquiries within one business day.</p>
              </section>

              <section className="space-y-2 border-t border-slate-100 pt-6 text-xs text-ink-soft/80">
                <h3 className="font-semibold text-ink uppercase tracking-wider text-xxs">Legal Disclaimer</h3>
                <p>
                  This Privacy Policy has been prepared for general business use by KDN Creative Solutions and is intended to provide a clear, professional overview of our data handling practices. It is not a substitute for formal legal advice. Data protection laws vary by jurisdiction and change over time, including India&apos;s Digital Personal Data Protection Act, 2023, which is subject to phased implementation and further rules. KDN Creative Solutions recommends that this document be reviewed by a qualified legal professional before it is relied upon as fully compliant or published in its final form.
                </p>
              </section>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
