import MarketingNav from '../components/nav/MarketingNav';
import SiteFooter from '../components/marketing/SiteFooter';

import SEOHead from '@/components/shared/SEOHead';
export default function TermsOfService() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SEOHead 
        title="Terms of Service | New Tech Advertising"
        description="Terms and conditions for using New Tech Advertising services. Read our full terms of service."
      />
      <MarketingNav />
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-3xl mx-auto px-6 py-12 w-full scroll-mt-16 focus:outline-none">
        <h1 className="text-3xl font-bold mb-2">Terms of Service</h1>
        <p className="text-slate-500 mb-8">Last updated: December 14, 2026</p>

        <div className="space-y-8 text-slate-700 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
            <p>By accessing and using the services provided by New Tech Advertising ("Company", "we", "us", or "our"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not access or use our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">2. Description of Services</h2>
            <p className="mb-3">New Tech Advertising ("NTA") is a Digital Growth Office and AI education platform based in Mason City, Iowa. We help local business owners understand how to grow by combining education, discovery, and connected digital systems, with human judgment and approval at each step.</p>
            <p>Depending on the scope you approve, our services may include website design and rebuilds, website accessibility work, local search and AI search visibility, content creation, video production, social media management, advertising management, and business systems setup across platforms such as Facebook, Instagram, YouTube, Google Business Profile, LinkedIn, and TikTok.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">Free NTA Business Growth Guide</h2>
            <p className="mb-3">NTA Business Growth Guide is a free educational plugin accessed through ChatGPT. It is separate from NTA's paid marketing and advertising services. Using the guide does not create a paid subscription, require a purchase, or obligate you to contact New Tech Advertising. ChatGPT account requirements and usage limits may apply under OpenAI's own terms.</p>
            <p className="mb-3">The Guide can search and retrieve NTA's published lessons and related educational links through a read-only website connection. That connection does not create accounts, save working business plans, schedule appointments, send messages, or purchase services. Keep a copy of any plan you want to retain; availability of a source or connection is not guaranteed.</p>
            <p className="mb-3">The guide offers general educational information about business ideas, planning, operations, marketing, AI, and financial considerations. Its responses and draft business plans may contain errors or incomplete assumptions and are not guarantees of revenue, profitability, financing, or other business outcomes. Review important facts and figures independently before acting.</p>
            <p className="mb-3">The guide does not provide individualized legal, tax, accounting, investment, or other regulated professional advice. Consult qualified professionals where appropriate, particularly for licensing, taxes, financing, contracts, and other consequential decisions.</p>
            <p>Conversations take place within ChatGPT and are also subject to <a href="https://openai.com/policies/terms-of-use/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">OpenAI's applicable terms</a> and <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">privacy policy</a>. For an overview of the guide, visit <a href="/business-planning-guide" className="text-blue-600 hover:underline">NTA's Business Planning Guide</a>.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. Payment Terms</h2>
            <p>Services are billed monthly. Payment is due at the beginning of each billing cycle. Some services may also include a one-time setup fee. Any setup fee is stated in your proposal or quote and agreed with you before work begins. We accept major credit cards and electronic payments. All fees are non-refundable except as expressly set forth in these Terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">4. Cancellation Policy</h2>
            <p>There are no long-term contracts. You may cancel your subscription at any time with no penalties or fees. Cancellation will take effect at the end of your current billing period.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">5. Refund Policy</h2>
            <p>We do not offer money-back guarantees. If you are not satisfied with our services, you may cancel at any time with no penalty. No refunds will be issued for partial months of service.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">6. User Accounts</h2>
            <p>To access certain features of the Service, you may be required to create an account. You agree to provide accurate, current, and complete information during the registration process and are responsible for all activities that occur under your account. You agree to immediately notify us of any unauthorized use of your account.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. User Responsibilities</h2>
            <p>You agree not to:</p>
            <ul className="list-disc pl-5 mt-2 space-y-1">
              <li>Use the Service for any unlawful purpose or in violation of any applicable laws.</li>
              <li>Post or transmit any content that is infringing, defamatory, obscene, or otherwise violates any law or right of any third party.</li>
              <li>Interfere with or disrupt the integrity or performance of the Service.</li>
              <li>Attempt to gain unauthorized access to the Service or its related systems or networks.</li>
              <li>Use the Service to send unsolicited commercial messages (spam).</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">8. Social Media Integrations (TikTok, Meta, Google, LinkedIn)</h2>
            <p className="mb-3">The Service allows you to connect and manage your social media accounts, including TikTok, Facebook, Instagram, YouTube, Google My Business, and LinkedIn. By connecting these accounts, you grant New Tech Advertising permission to access, manage, and publish content on your behalf in accordance with your instructions.</p>
            <p className="mb-3"><strong>TikTok:</strong> By connecting your TikTok account, you authorize us to access your account information, post content, and retrieve analytics data on your behalf using TikTok's official API. We comply with <a href="https://www.tiktok.com/legal/terms-of-service" target="_blank" className="text-blue-600 hover:underline">TikTok's Terms of Service</a> and <a href="https://www.tiktok.com/legal/privacy-policy" target="_blank" className="text-blue-600 hover:underline">TikTok's Privacy Policy</a>. You may revoke our access at any time from your TikTok account settings or from your dashboard.</p>
            <p className="mb-3"><strong>Meta (Facebook & Instagram):</strong> By connecting your Meta accounts, you authorize us to manage your Pages, post content, and access analytics in compliance with <a href="https://www.facebook.com/terms.php" target="_blank" className="text-blue-600 hover:underline">Meta's Terms of Service</a>.</p>
            <p className="mb-3"><strong>Google (YouTube & Google My Business):</strong> By connecting your Google account, you authorize us to manage your YouTube channel or Google Business Profile in compliance with <a href="https://policies.google.com/terms" target="_blank" className="text-blue-600 hover:underline">Google's Terms of Service</a>.</p>
            <p><strong>LinkedIn:</strong> By connecting your LinkedIn account, you authorize us to publish content and access engagement metrics in compliance with <a href="https://www.linkedin.com/legal/user-agreement" target="_blank" className="text-blue-600 hover:underline">LinkedIn's User Agreement</a>.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">9. Intellectual Property</h2>
            <p>All content, websites, and materials created specifically for your business remain your property. New Tech Advertising retains rights to its proprietary tools, processes, AI systems, and platform technology.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">10. Service Delivery</h2>
            <p>The services, timeline, and fees for each engagement are discussed with you and confirmed before work begins. For most services, we can complete initial setup within 48 hours after we receive the information and account access we need from you. Larger projects, such as website builds, follow the timeline agreed in your proposal. We will keep you informed of progress and of anything that affects the agreed timeline. Ongoing monthly services continue throughout your subscription.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">11. Disclaimers</h2>
            <p>The Service is provided on an "AS IS" and "AS AVAILABLE" basis. New Tech Advertising makes no warranties, expressed or implied, regarding the operation or availability of the Service, or the accuracy, completeness, or reliability of any information obtained through the Service. Marketing outcomes can vary based on market conditions beyond our control.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">12. Limitation of Liability</h2>
            <p>In no event shall New Tech Advertising be liable for any indirect, incidental, special, consequential, or punitive damages, including loss of profits, data, or goodwill, resulting from your use of or inability to use the Service.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">13. Governing Law</h2>
            <p>These Terms shall be governed and construed in accordance with the laws of the State of Iowa, without regard to its conflict of law provisions.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">14. Changes to Terms</h2>
            <p>We reserve the right to modify these Terms at any time. We will provide at least 30 days' notice prior to any material changes taking effect. By continuing to use the Service after revisions become effective, you agree to be bound by the revised terms.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">15. Contact Us</h2>
            <p>For questions about these Terms, contact us at <a href="mailto:info@newtechadvertising.com" className="text-blue-600 hover:underline">info@newtechadvertising.com</a> or call <a href="tel:641-420-8816" className="text-blue-600 hover:underline">641-420-8816</a>.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}