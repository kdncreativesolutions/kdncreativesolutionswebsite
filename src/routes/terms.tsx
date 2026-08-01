import { createFileRoute } from "@tanstack/react-router";
import { FadeIn } from "@/components/ui/fade-in";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — KDN Creative Solutions" },
      { name: "description", content: "Terms and conditions governing the digital marketing, web development, and design services provided by KDN Creative Solutions." },
      { property: "og:title", content: "Terms & Conditions — KDN Creative Solutions" },
      { property: "og:url", content: "/terms" },
    ],
    links: [{ rel: "canonical", href: "/terms" }],
  }),
  component: Terms,
});

function Terms() {
  return (
    <div className="bg-surface-muted min-h-screen pt-15 pb-20 sm:pt-10 sm:pb-28">
      <div className="mx-auto max-w-4xl px-6 sm:px-8">
        <FadeIn>
          <div className="rounded-[2.5rem] border border-slate-200/80 bg-white p-8 sm:p-14 shadow-soft">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3.5 py-1 text-xs font-bold uppercase tracking-widest text-brand">
              Legal Agreement
            </span>

            <h1 className="mt-6 font-display text-3xl font-bold tracking-tight text-ink sm:text-5xl">
              Terms & Conditions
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
                  Welcome to KDN Creative Solutions (&quot;KDN,&quot; &quot;the Agency,&quot; &quot;we,&quot; &quot;us,&quot; or &quot;our&quot;), a digital marketing and web development agency based in India. These Terms &amp; Conditions (&quot;Terms&quot;) govern the use of our website at <a href="https://kdncreativesolutions.com" target="_blank" rel="noopener noreferrer" className="text-brand font-medium hover:underline">https://kdncreativesolutions.com</a> (the &quot;Website&quot;) and the provision of any digital marketing, design, and development services we deliver to our clients (&quot;Client,&quot; &quot;you,&quot; or &quot;your&quot;), whether located in India, Australia, Canada, the United Kingdom, or elsewhere in the world.
                </p>
                <p>
                  KDN Creative Solutions provides website design and development, e-commerce solutions, UI/UX design, search engine optimisation (SEO), Google Ads management, Meta Ads management, social media marketing, branding and graphic design, content creation, and website maintenance services to businesses across a range of industries and geographies.
                </p>
                <p>
                  These Terms are intended to set clear, fair expectations for both parties — protecting your interests as a client and ours as a service provider — so that every project starts from a shared understanding of how we work together.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">2. Acceptance of Terms</h2>
                <p>
                  By accessing this Website, submitting an enquiry, engaging our services, signing a proposal, paying an invoice, or otherwise instructing KDN Creative Solutions to begin work, you confirm that you have read, understood, and agree to be bound by these Terms, together with any project-specific proposal, scope of work, or service agreement issued to you (collectively, the &quot;Agreement&quot;).
                </p>
                <p>
                  If you do not agree with any part of these Terms, you should not use this Website or engage our services. Where a signed proposal, quote, or service agreement contains terms that differ from this page, the terms of that specific written agreement will take precedence for that engagement, with these Terms applying to all matters not otherwise addressed.
                </p>
                <p>
                  These Terms apply to all individuals, sole traders, partnerships, companies, and organisations that engage KDN Creative Solutions for any service, regardless of the country in which they are based.
                </p>
              </section>

              <section className="space-y-4">
                <h2 className="font-display text-xl font-bold text-ink">3. Services We Provide</h2>
                <p>
                  KDN Creative Solutions offers the following core services. The specific scope, deliverables, and timeline for any engagement will be set out separately in a written proposal or service agreement, which forms part of the Agreement between us.
                </p>
                <div className="space-y-3 pl-2 sm:pl-4 border-l-2 border-slate-100">
                  <div>
                    <h3 className="font-semibold text-ink">3.1 Website Design &amp; Development</h3>
                    <p className="mt-1">Design and development of custom, responsive websites built on modern technology, including planning, wireframing, visual design, front-end and back-end development, and pre-launch testing.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">3.2 E-commerce Development</h3>
                    <p className="mt-1">Design and development of online stores, including product catalogue setup, payment gateway integration, shopping cart functionality, and order management systems.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">3.3 UI/UX Design</h3>
                    <p className="mt-1">User interface and user experience design services, including wireframes, prototypes, user flows, and usability-focused visual design intended to improve engagement and conversion.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">3.4 SEO Services</h3>
                    <p className="mt-1">On-page, technical, and/or local search engine optimisation services intended to improve a website&apos;s visibility in organic search results over time.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">3.5 Google Ads</h3>
                    <p className="mt-1">Setup, management, and optimisation of Google Search, Display, Shopping, and/or Performance Max advertising campaigns on behalf of the Client.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">3.6 Meta Ads</h3>
                    <p className="mt-1">Setup, management, and optimisation of advertising campaigns on Facebook, Instagram, and other Meta platforms, including ad creative direction, audience targeting, and budget management.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">3.7 Social Media Management</h3>
                    <p className="mt-1">Ongoing content planning, creation, scheduling, posting, and community management across agreed social media platforms.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">3.8 Branding &amp; Graphic Design</h3>
                    <p className="mt-1">Development of brand identity assets, including logos, colour palettes, typography systems, brand guidelines, and supporting marketing collateral.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">3.9 Content Creation</h3>
                    <p className="mt-1">Production of written, visual, or video content — including copywriting, reels, photography direction, and marketing collateral — for use across websites, social media, and advertising.</p>
                  </div>
                  <div>
                    <h3 className="font-semibold text-ink">3.10 Website Maintenance</h3>
                    <p className="mt-1">Ongoing technical support, updates, backups, and monitoring services for existing websites, provided under a separate maintenance agreement or retainer.</p>
                  </div>
                </div>
                <p>
                  KDN reserves the right to determine, at its own discretion, the most suitable tools, platforms, and technical methods used to deliver any of the above services, unless a specific platform or technology has been agreed with the Client in writing.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">4. Client Responsibilities</h2>
                <p>A successful project depends on timely, accurate cooperation from both parties. By engaging KDN Creative Solutions, the Client agrees to:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Provide accurate, complete, and lawful content, logos, branding assets, product information, and other materials required for the project.</li>
                  <li>Respond to requests for feedback, approvals, and content within a reasonable timeframe, as specified in the project timeline.</li>
                  <li>Ensure that all content, images, trademarks, and materials supplied to KDN are either owned by the Client or properly licensed for use, and do not infringe the intellectual property or other rights of any third party.</li>
                  <li>Provide access to any existing website, hosting account, domain registrar, advertising account, or third-party platform required to perform the agreed services.</li>
                  <li>Designate an authorised point of contact for approvals, feedback, and sign-off during the course of the project.</li>
                  <li>Make payments in accordance with the agreed invoicing schedule.</li>
                </ul>
                <p>
                  KDN Creative Solutions is not responsible for delays, errors, or issues arising from inaccurate, incomplete, unlawful, or late-supplied materials or approvals provided by the Client.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">5. Project Timeline &amp; Delivery</h2>
                <p>Estimated project timelines are provided in good faith at the proposal stage, based on the agreed scope of work and an assumption of timely Client cooperation. Typical indicative timeframes are:</p>
                <ul className="list-disc space-y-1 pl-5">
                  <li>Landing pages: 2–3 weeks</li>
                  <li>Full websites: 4–8 weeks</li>
                  <li>Combined branding, website, and marketing engagements: 8–12 weeks, delivered in phases</li>
                </ul>
                <p>These timeframes are estimates only and are not a guaranteed delivery date unless expressly confirmed in writing for a specific project.</p>
                <p>Project delays caused by late client approvals, late or incomplete content submissions, delayed access to accounts or platforms, or changes to the agreed scope after work has commenced are not the responsibility of KDN Creative Solutions, and any resulting extension to the timeline will not constitute a breach of the Agreement by KDN.</p>
                <p>Where delays on the Client&apos;s part push a project beyond its originally scoped timeframe, KDN reserves the right to reschedule remaining work according to current team availability.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">6. Revisions Policy</h2>
                <p>The number of revision rounds included in a project will be specified in the relevant proposal or service agreement. Unless otherwise agreed in writing:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Revisions must relate to the originally agreed scope of work and brief.</li>
                  <li>Requests that introduce new pages, features, designs, or functionality beyond the original scope will be treated as a change request and may incur additional charges.</li>
                  <li>Revision requests should be consolidated and submitted together where possible, rather than in a continuous piecemeal stream, to keep the project on schedule.</li>
                  <li>Additional revision rounds beyond those included in the proposal will be quoted and billed separately at KDN&apos;s standard rates.</li>
                </ul>
                <p>KDN Creative Solutions aims to accommodate reasonable feedback at every stage of a project, while protecting the agreed timeline and budget for both parties.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">7. Payments &amp; Billing</h2>
                <p>Payment terms for each project will be set out in the relevant proposal, quote, or invoice. Standard payment structures may include an upfront deposit, milestone-based payments, or full payment prior to commencement, depending on the nature and size of the engagement.</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Invoices are payable within the timeframe stated on the invoice, unless otherwise agreed in writing.</li>
                  <li>Monthly marketing services — including SEO, Google Ads, Meta Ads, and social media management retainers — require ongoing, recurring payments in accordance with the agreed contract, and continue until either party provides the notice required to terminate the arrangement under Section 19.</li>
                  <li>Third-party costs — including but not limited to web hosting, domain registration, premium plugins, themes, APIs, fonts, stock imagery, and software subscriptions — are payable by the Client and are not included in KDN&apos;s service fees unless explicitly stated in the proposal.</li>
                  <li>Advertising spend for Google Ads and Meta Ads campaigns is separate from KDN&apos;s management fees and is paid directly by the Client to the relevant advertising platform, unless a specific alternative arrangement has been agreed in writing.</li>
                  <li>All fees are quoted exclusive of applicable taxes unless stated otherwise. Indian Goods and Services Tax (GST) will be added at the prevailing rate where legally required, and Clients based outside India are responsible for any local taxes, duties, or withholding applicable in their own jurisdiction.</li>
                  <li>Late payments may incur a reasonable administrative fee and/or interest charge, and may result in the suspension of services as described in Section 7.1 below.</li>
                </ul>
                <div className="pt-2 space-y-2">
                  <h3 className="font-semibold text-ink">7.1 Overdue Invoices &amp; Suspension of Work</h3>
                  <p>KDN Creative Solutions reserves the right to suspend work on any active project, pause any live advertising campaign, or restrict access to deliverables where an invoice remains overdue and unpaid, until payment is received in full. KDN will not be liable for any loss, delay, or damage arising from a suspension of services carried out under this clause.</p>
                </div>
                <div className="pt-2 space-y-2">
                  <h3 className="font-semibold text-ink">7.2 Emergency &amp; After-Hours Support</h3>
                  <p>Standard support is provided during the business hours listed in Section 23. Emergency or urgent support requested outside these business hours — including evenings, weekends, and public holidays — may incur additional charges at KDN&apos;s discretion, to be communicated to the Client before the work is carried out wherever practical.</p>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">8. Refund &amp; Cancellation Policy</h2>
                <p>Because our services involve significant time, strategy, and creative work from the outset of a project, the following refund and cancellation terms apply:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Deposits paid to commence a project are non-refundable once work has begun, as they cover initial strategy, planning, and resource allocation.</li>
                  <li>Fees for work already completed, delivered, or in progress at the time of cancellation are non-refundable.</li>
                  <li>Monthly marketing retainers (SEO, Google Ads, Meta Ads, social media) may be cancelled by either party with the notice period specified in the relevant service agreement, typically no less than 30 days&apos; written notice. Fees already paid for the current billing cycle are non-refundable.</li>
                  <li>Advertising spend already submitted to Google, Meta, or any other advertising platform is non-refundable by KDN, as these funds are paid directly to the platform and are subject to that platform&apos;s own policies.</li>
                  <li>Any refund approved at KDN&apos;s discretion outside the circumstances above will be prorated based on work completed and costs already incurred.</li>
                </ul>
                <p>This policy does not affect any statutory rights the Client may have under applicable consumer protection law in their jurisdiction, which operate alongside and are not limited by this clause.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">9. Intellectual Property Rights</h2>
                <p>Ownership of intellectual property created during a project transfers between KDN Creative Solutions and the Client as follows:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Final website files, designs, and custom deliverables created specifically for the Client transfer to the Client&apos;s ownership upon receipt of full and final payment for the relevant project, unless a different arrangement has been agreed in writing.</li>
                  <li>Until full and final payment has been received, all work-in-progress files, designs, code, and deliverables remain the intellectual property of KDN Creative Solutions.</li>
                  <li>KDN retains ownership of any pre-existing tools, frameworks, code libraries, templates, or proprietary processes used in the delivery of a project, and grants the Client a licence to use these solely as part of the delivered project.</li>
                  <li>Third-party assets — including licensed stock photography, fonts, plugins, and themes — remain subject to the licence terms of their original provider, and the Client is responsible for ensuring any ongoing licence requirements are met after project handover.</li>
                  <li>KDN Creative Solutions reserves the right to display completed projects, including website designs, branding, and campaign creative, in its portfolio, case studies, and marketing materials, unless the Client requests confidentiality in writing prior to project completion.</li>
                </ul>
                <p>Where the Client supplies their own content, branding, or materials, ownership of those materials remains with the Client, and the Client is solely responsible for ensuring they have the legal right to use and supply them.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">10. Website Hosting &amp; Third-Party Services</h2>
                <p>Unless website hosting, domain registration, or specific third-party subscriptions are explicitly included as a line item in the proposal, the Client is responsible for purchasing and maintaining these services directly, or for reimbursing KDN for costs incurred on the Client&apos;s behalf.</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>KDN is not responsible for outages, downtime, data loss, or performance issues caused by third-party hosting providers, domain registrars, content delivery networks, or other external services.</li>
                  <li>Where KDN manages a third-party account or subscription on the Client&apos;s behalf, the Client authorises KDN to make reasonable purchasing and configuration decisions necessary to deliver the agreed services.</li>
                  <li>The Client is responsible for the timely renewal of any third-party services not actively managed by KDN, and KDN is not liable for consequences arising from lapsed third-party subscriptions, domains, or hosting plans.</li>
                </ul>
                <p>KDN Creative Solutions is not responsible for the terms, pricing, policies, security practices, or service availability of any third-party platform, including but not limited to hosting providers, Google, Meta, payment gateways, and plugin or software vendors.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">11. Confidentiality</h2>
                <p>KDN Creative Solutions treats all Client business information, strategy documents, account access, financial information, and other non-public materials shared during the course of an engagement as strictly confidential.</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Confidential information will not be disclosed to any third party without the Client&apos;s prior written consent, except where required by law, regulation, or a valid legal process.</li>
                  <li>Confidential information will only be used internally by KDN&apos;s team for the purpose of delivering the agreed services.</li>
                  <li>This confidentiality obligation continues beyond the end of the engagement and remains binding even after a project has been completed or a contract has ended.</li>
                </ul>
                <p>The Client agrees to treat any proprietary tools, pricing, internal processes, or strategy frameworks shared by KDN during the engagement as confidential in the same manner.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">12. Limitation of Liability</h2>
                <p>To the maximum extent permitted by applicable law, KDN Creative Solutions&apos; total liability arising out of or in connection with any project or service, whether in contract, tort (including negligence), or otherwise, is limited to the total fees paid by the Client to KDN for the specific service giving rise to the claim in the three (3) months preceding the event.</p>
                <p>KDN Creative Solutions will not be liable for any indirect, incidental, special, or consequential loss or damage, including but not limited to loss of profits, loss of revenue, loss of business opportunity, loss of data, or reputational damage, arising from the use of our services or deliverables, even where KDN has been advised of the possibility of such loss.</p>
                <p>Nothing in these Terms is intended to exclude or limit any liability that cannot lawfully be excluded or limited under the laws of Australia, India, Canada, the United Kingdom, or any other applicable jurisdiction, including any non-excludable consumer guarantees.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">13. Warranty Disclaimer</h2>
                <p>Services and deliverables are provided on an &quot;as is&quot; and &quot;as available&quot; basis. Except as expressly stated in these Terms or as required by applicable law, KDN Creative Solutions makes no warranties or representations, express or implied, regarding the services provided, including but not limited to any implied warranty of merchantability, fitness for a particular purpose, or non-infringement.</p>
                <p>KDN does not warrant that any website, application, or digital deliverable will be entirely free of errors, bugs, or interruptions, or that any such issues will always be corrected immediately, although KDN will use reasonable commercial efforts to identify and resolve issues within the scope of any agreed maintenance or support arrangement.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">14. SEO &amp; Marketing Results Disclaimer</h2>
                <p>Digital marketing outcomes are influenced by many factors outside KDN&apos;s direct control, including search engine algorithm changes, market competition, industry conditions, advertising platform policies, and Client-side factors such as website content, pricing, and offer.</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>KDN Creative Solutions does not guarantee specific search engine rankings, website traffic levels, lead volumes, sales figures, conversion rates, return on ad spend, or any other specific advertising or marketing result.</li>
                  <li>SEO is a long-term, ongoing process, and results can vary significantly by industry, competition, and market conditions; timelines for visible improvement cannot be guaranteed.</li>
                  <li>Paid advertising performance (Google Ads, Meta Ads) depends in part on factors outside KDN&apos;s control, including platform auction dynamics, seasonal demand, and changes to advertising policies made by Google or Meta.</li>
                  <li>Any performance figures, projections, or benchmarks discussed during a sales or strategy conversation are estimates for planning purposes only and do not constitute a guarantee of future performance.</li>
                </ul>
                <p>The Client acknowledges and accepts that engaging KDN for SEO, Google Ads, Meta Ads, or any other marketing service does not guarantee any specific business outcome, and that KDN&apos;s obligation is to deliver the agreed services using reasonable skill, care, and industry best practice.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">15. Social Media Disclaimer</h2>
                <p>Where KDN provides social media management or content creation services, the Client acknowledges that:</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>KDN does not control, and is not responsible for, the policies, algorithms, features, or availability of any third-party social media platform, including changes that may affect account reach, functionality, or advertising performance.</li>
                  <li>Follower growth, engagement rates, and content reach cannot be guaranteed, as these are influenced by platform algorithms and audience behaviour outside KDN&apos;s control.</li>
                  <li>The Client is responsible for ensuring that any content, promotions, or campaigns comply with the terms of service of the relevant social media platform and any applicable advertising standards or consumer protection regulations in their jurisdiction.</li>
                  <li>KDN is not liable for account suspensions, content removals, or advertising restrictions imposed by a social media platform, provided KDN has acted in accordance with the platform&apos;s published guidelines to the best of its knowledge at the time.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">16. Website Security</h2>
                <p>KDN Creative Solutions follows industry-standard practices when building and maintaining websites, including reasonable measures to reduce security risks. However, no website or online system can be guaranteed to be completely free from security vulnerabilities, malicious attacks, or unauthorised access.</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>Where a website is not covered by an active KDN maintenance or security plan, the Client is responsible for ongoing software updates, security patches, and monitoring after project handover.</li>
                  <li>KDN is not liable for security breaches, data loss, or damage resulting from Client-side actions, including the installation of unapproved plugins or themes, weak account credentials, or a lapse in third-party hosting security.</li>
                  <li>In the event of a security incident affecting a website built or maintained by KDN, KDN will provide reasonable assistance to investigate and remediate the issue, which may be billed separately if outside the scope of an active maintenance agreement.</li>
                </ul>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">17. Third-Party Links</h2>
                <p>Our Website and client deliverables may contain links to third-party websites, platforms, or services that are not owned or controlled by KDN Creative Solutions. We have no control over, and accept no responsibility for, the content, privacy policies, or practices of any third-party websites or services.</p>
                <p>The inclusion of any link does not imply endorsement by KDN of the linked website or service. Users and Clients access third-party links at their own risk.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">18. Privacy Reference</h2>
                <p>
                  KDN Creative Solutions collects and processes personal information in accordance with our Privacy Policy, available at <a href="/privacy" className="text-brand font-semibold hover:underline">https://kdncreativesolutions.com/privacy</a>, which is incorporated into these Terms by reference and forms part of the Agreement. Our data handling practices are designed to align with India&apos;s Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000 (including the Sensitive Personal Data or Information Rules), as the primary framework governing KDN as an India-based business, while also having regard to the Australian Privacy Principles, the UK/EU GDPR, and Canada&apos;s PIPEDA for Clients based in those regions. By using our Website or engaging our services, you consent to the collection and use of information as described in that policy.
                </p>
                <p>
                  Where a project involves handling Client customer data (for example, through advertising pixels, analytics, or e-commerce integrations), the Client remains responsible for ensuring their own compliance with the data protection laws applicable to their own business and customer base.
                </p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">19. Termination of Services</h2>
                <p>Either party may terminate an ongoing services agreement (such as an SEO, Google Ads, Meta Ads, or social media retainer) by providing written notice in accordance with the notice period stated in the relevant service agreement, typically no less than 30 days.</p>
                <ul className="list-disc space-y-2 pl-5">
                  <li>KDN Creative Solutions reserves the right to terminate or suspend services immediately, without notice, in cases of non-payment, breach of these Terms, unlawful use of our services, or abusive conduct toward our team.</li>
                  <li>Upon termination, the Client remains responsible for payment of all fees for work completed, in progress, or already committed (such as pre-paid advertising spend) up to the effective date of termination.</li>
                  <li>Termination of a project does not affect any rights or obligations that, by their nature, are intended to survive termination — including confidentiality, intellectual property, and limitation of liability provisions.</li>
                </ul>
                <p>Following termination, KDN will provide reasonable assistance to hand over accounts, files, and access credentials for which the Client has paid in full, within a reasonable timeframe.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">20. Force Majeure</h2>
                <p>
                  KDN Creative Solutions will not be held liable for any delay or failure to perform its obligations under these Terms where such delay or failure arises from circumstances beyond its reasonable control, including but not limited to natural disasters, pandemics, government action, internet or telecommunications outages, power failures, third-party platform outages (including Google, Meta, hosting providers, or payment processors), industrial action, or other events of force majeure.
                </p>
                <p>In such circumstances, KDN&apos;s obligations will be suspended for the duration of the event, and reasonable efforts will be made to resume services as soon as practicable once the event has been resolved.</p>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">21. Governing Law</h2>
                <p>
                  These Terms are governed by, and will be construed in accordance with, the laws of India, without regard to conflict of law principles, unless a separate written agreement between KDN Creative Solutions and the Client specifies otherwise.
                </p>
                <p>
                  Where a Client is based outside India — including in Australia, Canada, the United Kingdom, or elsewhere — the parties agree that any dispute will first be addressed through good-faith negotiation, and that the courts of Ahmedabad, Gujarat, India will have exclusive jurisdiction over any dispute that cannot be resolved informally, without prejudice to any mandatory consumer protection rights available to the Client under their local law.
                </p>
                <div className="pt-2 space-y-2">
                  <h3 className="font-semibold text-ink">21.1 Arbitration</h3>
                  <p>If a dispute cannot be resolved through good-faith negotiation within thirty (30) days of either party raising it in writing, either party may elect to refer the dispute to binding arbitration under the Arbitration and Conciliation Act, 1996 (India), conducted by a sole arbitrator appointed by mutual agreement, seated in Ahmedabad, Gujarat, India, with proceedings conducted in English. The arbitrator&apos;s decision will be final and binding on both parties, subject to any rights of appeal available under Indian law.</p>
                </div>
              </section>

              <section className="space-y-3">
                <h2 className="font-display text-xl font-bold text-ink">22. Changes to These Terms</h2>
                <p>
                  KDN Creative Solutions may update or revise these Terms from time to time to reflect changes in our services, business practices, or legal requirements. The updated Terms will be posted on this page with a revised &quot;Effective Date.&quot;
                </p>
                <p>
                  Continued use of our Website or services after any changes have been posted constitutes acceptance of the revised Terms. For active Clients under an ongoing service agreement, material changes affecting that agreement will be communicated directly, wherever practical, before they take effect.
                </p>
              </section>

              <section className="space-y-3 border-t border-slate-100 pt-8">
                <h2 className="font-display text-xl font-bold text-ink">23. Contact Information</h2>
                <p>If you have any questions about these Terms &amp; Conditions, or wish to discuss a project, please contact us:</p>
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
                <p className="text-xs text-ink-soft">We aim to respond to all enquiries within one business day.</p>
              </section>

              <section className="space-y-2 border-t border-slate-100 pt-6 text-xs text-ink-soft/80">
                <h3 className="font-semibold text-ink uppercase tracking-wider text-xxs">Legal Disclaimer</h3>
                <p>
                  This Terms &amp; Conditions document has been prepared for general business use by KDN Creative Solutions and is intended to provide a clear, professional framework for client engagements. It is not a substitute for formal legal advice. Laws affecting digital service agreements, consumer protection, and data privacy vary by jurisdiction and change over time. KDN Creative Solutions recommends that this document be reviewed by a qualified legal professional in each relevant jurisdiction before it is relied upon as a legally binding agreement or published in its final form.
                </p>
              </section>
            </div>
          </div>
        </FadeIn>
      </div>
    </div>
  );
}
