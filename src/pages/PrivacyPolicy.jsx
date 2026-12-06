import MarketingNav from '../components/nav/MarketingNav';
import SiteFooter from '../components/marketing/SiteFooter';

import SEOHead from '@/components/shared/SEOHead';
export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <SEOHead 
        title="Privacy Policy | New Tech Advertising"
        description="Read the privacy policy for New Tech Advertising. Learn how we protect your data and information."
      />
      <MarketingNav />
      <main id="main-content" tabIndex={-1} className="flex-1 max-w-3xl mx-auto px-6 py-12 w-full scroll-mt-16 focus:outline-none">
        <h1 className="text-3xl font-bold mb-2">Privacy Policy</h1>
        <p className="text-slate-500 mb-8">Last updated: December 6, 2026</p>

        <div className="space-y-8 text-slate-700">
          <section>
            <h2 className="text-xl font-semibold mb-3">1. Information We Collect</h2>
            <p>We collect information you provide directly to us, including your name, business name, email address, phone number, website URL, and social media profiles when you sign up for our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">2. How We Use Your Information</h2>
            <p>We use your information to provide and improve our marketing services, communicate with you about your account, process payments, and deliver the AI-powered marketing solutions you've subscribed to.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">3. Information Sharing</h2>
            <p>We do not sell your personal information. We may share your information with service providers who assist in delivering our services, such as hosting providers and payment processors.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">4. Data Security</h2>
            <p>We implement reasonable security measures to protect your information from unauthorized access, alteration, or destruction. However, no internet transmission is completely secure.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">5. Cookies and Tracking</h2>
            <p>We use cookies and similar technologies to improve your experience on our website, analyze traffic, and understand how visitors interact with our services.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">6. Your Rights</h2>
            <p>You have the right to access, update, or delete your personal information. You may also opt out of marketing communications at any time.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">7. Children's Privacy</h2>
            <p>Our services are not directed to individuals under 18 years of age. We do not knowingly collect personal information from children.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">8. Third-Party Platform Integrations (TikTok, Meta, Google, LinkedIn)</h2>
            <p className="mb-3">Our platform allows users to connect their social media accounts — including TikTok, Facebook, Instagram, YouTube, Google My Business, and LinkedIn — to manage content, view analytics, and oversee advertising performance from a single dashboard.</p>
            <p className="mb-3"><strong>TikTok:</strong> When you connect your TikTok account, we access your basic account information (display name, profile image, account ID) to identify the linked account within our platform. We may also access your video list and performance data to display analytics, and publish video content on your behalf if you use our scheduling features. We request only the minimum permissions necessary. TikTok data is used solely to provide services back to you and is never sold or shared with third parties. You may disconnect your TikTok account at any time from your dashboard, which will revoke our access. For more information on how TikTok handles your data, see <a href="https://www.tiktok.com/legal/privacy-policy" target="_blank" className="text-blue-600 hover:underline">TikTok's Privacy Policy</a>.</p>
            <p className="mb-3"><strong>Meta (Facebook & Instagram):</strong> When you connect your Facebook or Instagram account, we access your pages and business account data to display analytics and post content on your behalf. Meta data is used solely to deliver our services to you.</p>
            <p className="mb-3"><strong>Google (YouTube & Google My Business):</strong> When you connect your Google account, we access your YouTube channel or Google Business Profile to display performance metrics and manage your presence. Google data is used solely to deliver our services to you.</p>
            <p><strong>LinkedIn:</strong> When you connect your LinkedIn account, we access your profile and organization data to publish content and view engagement metrics. LinkedIn data is used solely to deliver our services to you.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">NTA Business Growth Guide (Free ChatGPT Plugin)</h2>
            <p className="mb-3">The NTA Business Growth Guide is a free educational plugin available through ChatGPT. It helps visitors explore business ideas and create working business plans. Using the guide does not require purchasing New Tech Advertising services.</p>
            <p className="mb-3">When you use the guide in ChatGPT, your conversation takes place on OpenAI's platform, not in a form hosted on the NTA website. ChatGPT account access, conversation handling, retention, privacy controls, and applicable data practices are governed by OpenAI's terms and privacy policies. Review <a href="https://openai.com/policies/privacy-policy/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">OpenAI's Privacy Policy</a> before sharing information.</p>
            <p className="mb-3">The guide uses NTA educational reference materials to provide general business guidance. It does not require you to connect bank accounts, upload customer records, or provide confidential financial or personal information. Please avoid entering sensitive business or customer information unless you understand the platform's applicable privacy controls.</p>
            <p className="mb-3"><strong>Published-lesson connection:</strong> When you ask the Guide to find or read NTA teaching, ChatGPT sends a short search topic or a lesson identifier to NTA's hosted connection. The connection returns published lesson text and related educational links from newtechadvertising.com. It does not need your full conversation, customer records, bank information, or access to NTA's private business systems. Please keep search requests free of personal or confidential details.</p>
            <p className="mb-3">This connection does not save search requests, business plans, or customer records in NTA's application database, send messages, or subscribe you to marketing. NTA and its hosting provider process requests to deliver the requested public content; normal technical or security logs may be generated by the hosting service.</p>
            <p>Questions or privacy requests about NTA's Guide connection can be sent using the contact details below. For requests about data in your ChatGPT account or conversations, use OpenAI's available privacy and account controls.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">9. Changes to This Policy</h2>
            <p>We may update this privacy policy from time to time. We will notify you of significant changes by posting the new policy on our website.</p>
          </section>

          <section>
            <h2 className="text-xl font-semibold mb-3">10. Contact Us</h2>
            <p>If you have questions about this privacy policy, please contact us at <a href="mailto:info@newtechadvertising.com" className="text-blue-600 hover:underline">info@newtechadvertising.com</a> or call <a href="tel:641-420-8816" className="text-blue-600 hover:underline">641-420-8816</a>.</p>
          </section>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}