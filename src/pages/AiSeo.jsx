import GetFoundOffer from '@/components/shared/GetFoundOffer';
import { Link } from 'react-router-dom';
import { ArrowRight, Brain, CheckCircle2, Compass, FileQuestion, Search, Users } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import ServiceQuestionLinks from '@/components/shared/ServiceQuestionLinks';
import SEOHead from '@/components/shared/SEOHead';
import QuestionDiscovery from '@/components/knowledge/QuestionDiscovery';

const AI_SEARCH_FAQS = [
  {
    question: 'How can my business show up in ChatGPT and AI search?',
    answer: 'Start by making the business easy to understand: use clear service and location information, answer real customer questions, keep facts consistent across the web, earn trustworthy reviews and references, and publish useful source material that AI systems can retrieve and cite.'
  },
  {
    question: 'Is AI search visibility different from traditional SEO?',
    answer: 'They overlap, but they are not identical. Traditional SEO focuses heavily on search-engine rankings. AI visibility also depends on whether answer engines can understand the business, retrieve useful evidence, connect the brand to a topic, and choose the site or other trusted sources when forming an answer.'
  },
  {
    question: 'Can anyone guarantee that ChatGPT or another AI will recommend my business?',
    answer: 'No. AI answers vary by model, prompt, location, available sources, and timing. NTA focuses on improving the clarity, usefulness, structure, and authority signals that give a business a better chance to be understood and cited.'
  },
  {
    question: 'What should I improve first for AI visibility?',
    answer: 'Begin with accurate business facts and a useful website, then strengthen the pages that answer the questions customers actually ask. Technical crawl access matters, but useful source material, clear authorship, structured data, reviews, and outside references also help build authority.'
  }
];

const AI_SEARCH_SERVICE = {
  name: 'AI Search Visibility and SEO Guidance',
  serviceType: 'AI search visibility, SEO, and digital authority guidance for small business',
  description: 'NTA helps small businesses make their services, knowledge, locations, and trustworthy evidence easier for Google and AI answer engines to understand.',
  areaServed: 'North Iowa and Southern Minnesota',
  audience: 'Small-business owners and local service businesses'
};

const questions = [
  'What are customers actually searching or asking for?',
  'Can Google and AI systems clearly understand what your business does?',
  'Does your website answer useful questions with real business knowledge?',
  'Are your business name, services, locations and contact details consistent?',
  'Do reviews and customer experiences support the story your website tells?',
  'Are you measuring what people find and what they do next?',
];

export default function AiSeo() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <SEOHead
        title="Get Found on Google, Maps & AI Search in North Iowa | NTA"
        description="A one-time setup for North Iowa and Southern Minnesota businesses: Google Business Profile, Maps, Bing, AI search and listings, with a 30-day report."
        faqs={AI_SEARCH_FAQS}
        serviceData={AI_SEARCH_SERVICE}
        learningData={{
          name: 'AI Search Visibility for Small Business',
          description: 'A practical introduction to how small businesses can become easier for search engines and AI answer systems to understand and cite.',
          educationalLevel: 'Beginner',
          learningResourceType: 'Practical guide'
        }}
      />
      <MarketingNav />
      <main>
        <section className="relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(16,185,129,0.16),_transparent_42%)]" />
          <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-sm font-semibold text-emerald-300"><Search className="h-4 w-4" /> Search, Google & AI visibility</div>
            <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-5xl md:text-6xl">Can people find your business <span className="text-emerald-400">when they ask AI?</span></h1>
            <div className="mt-7 max-w-3xl">
              <h2 className="text-2xl font-bold text-white">How can a business become easier to find in Google and AI search?</h2>
              <p className="speakable mt-3 text-lg leading-relaxed text-slate-300 md:text-xl">Make the business easy to understand and useful to cite: keep services, locations, and contact information clear; answer real customer questions; publish trustworthy source material; strengthen reviews and outside references; and make sure search and AI crawlers can reach the site.</p>
              <p className="mt-4 text-base leading-relaxed text-slate-400">SEO is not simply a race for rankings. Sometimes the gap is technical. Sometimes it is content, reviews, Google Business Profile information, website structure, or simply that the business has never captured what its people already know.</p>
              <p className="mt-4 text-base leading-relaxed text-slate-400">You may hear this work called <strong className="text-slate-200">GEO — Generative Engine Optimization</strong>. NTA uses the plainer term <strong className="text-slate-200">AI Search Visibility</strong>: helping search engines and AI answer systems understand what your business does, what it knows, and when its information may be useful to someone asking a question.</p>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <a href="#get-found-setup" className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-7 py-4 font-bold text-white transition hover:bg-emerald-500">See the Get Found setup <ArrowRight className="h-5 w-5" /></a>
              <Link to="/start" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 px-7 py-4 font-bold text-white transition hover:border-slate-400">Start a Free Growth Conversation</Link>
            </div>
          </div>
        </section>

        <GetFoundOffer />

        <section className="border-b border-slate-800 bg-slate-950 py-10">
          <div className="mx-auto max-w-5xl px-6">
            <p className="text-lg leading-relaxed text-slate-300">Your Google Business Profile is often the first thing nearby customers see. <Link to="/google-business-profile" className="font-semibold text-emerald-400 underline hover:text-emerald-300">See what a complete, accurate profile includes</Link>.</p>
          </div>
        </section>

        <section className="bg-white py-20 text-slate-900">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-3xl"><p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Questions before tactics</p><h2 className="mt-3 text-3xl font-black md:text-4xl">Being found starts with being clear.</h2><p className="mt-5 text-lg leading-relaxed text-slate-600">Before adding pages or chasing keywords, understand the questions customers ask, the services that matter, the areas you actually serve, and the knowledge that makes your business useful.</p></div>
            <div className="mt-10 grid gap-4 md:grid-cols-2">
              {questions.map(q => <div key={q} className="flex gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-5"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" /><p className="font-semibold">{q}</p></div>)}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-800 bg-slate-900 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">NTA Point of View</p>
            <h2 className="mt-3 max-w-4xl text-3xl font-black text-white md:text-4xl">Search visibility is one part of the Digital Growth Roadmap™.</h2>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6"><FileQuestion className="h-7 w-7 text-emerald-400" /><h3 className="mt-4 text-xl font-bold text-white">Answer real questions</h3><p className="mt-2 leading-relaxed text-slate-400">Useful pages begin with customer questions and the experience of the people inside the business—not filler written just to create another page.</p></div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6"><Users className="h-7 w-7 text-emerald-400" /><h3 className="mt-4 text-xl font-bold text-white">Capture what people know</h3><p className="mt-2 leading-relaxed text-slate-400">Owners, employees and customers continually reveal language, problems and answers that can strengthen the Knowledge Library and public website.</p></div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950 p-6"><Compass className="h-7 w-7 text-emerald-400" /><h3 className="mt-4 text-xl font-bold text-white">Connect the system</h3><p className="mt-2 leading-relaxed text-slate-400">Website structure, Google, reviews, content, follow-up and measurement work better when they are treated as connected parts of the business.</p></div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 text-slate-900">
          <div className="mx-auto grid max-w-5xl gap-10 px-6 md:grid-cols-2">
            <div><Brain className="h-8 w-8 text-emerald-600" /><h2 className="mt-4 text-3xl font-black">What about AI search?</h2><p className="mt-4 leading-relaxed text-slate-600">People increasingly ask AI tools questions as well as searching Google. The same foundation matters: clear facts, useful explanations, trustworthy source material and a business that can be understood. NTA does not promise a particular ranking or AI citation.</p></div>
            <div><Search className="h-8 w-8 text-emerald-600" /><h2 className="mt-4 text-3xl font-black">What AI can help with</h2><p className="mt-4 leading-relaxed text-slate-600">AI can help organize questions, summarize source material, identify patterns, prepare drafts and keep knowledge easier to retrieve. People provide the knowledge, review the work and make the decisions.</p></div>
          </div>
        </section>

        <section className="bg-slate-950 py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">How NTA approaches AI Search Visibility</p>
              <h2 className="mt-3 text-3xl font-black text-white md:text-4xl">Baseline → Diagnose → Improve → Verify → Monitor</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-400">The goal is not to chase a score or promise that an AI system will recommend a business. We begin by seeing what search and AI systems can find today, identify the gaps, improve the strongest existing pages and business signals, then repeat the same questions so we can see what changed.</p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-5">
              {[
                ['1', 'Baseline', 'Record where the business appears now using a consistent set of real customer questions.'],
                ['2', 'Diagnose', 'Check content, crawl access, structure, business facts, authority signals and missing answers.'],
                ['3', 'Improve', 'Strengthen useful existing pages before creating more content. Add clear answers, evidence and structured data where appropriate.'],
                ['4', 'Verify', 'Confirm the important content is visible to people and available in crawler-ready HTML.'],
                ['5', 'Monitor', 'Repeat the same benchmark and watch whether the business becomes better understood and cited over time.'],
              ].map(([number, title, copy]) => (
                <article key={title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
                  <div className="text-sm font-black text-emerald-400">{number}</div>
                  <h3 className="mt-2 text-lg font-bold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-slate-800 bg-slate-900/35 py-20">
          <div className="mx-auto max-w-5xl px-6">
            <div className="mb-10 text-center"><p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-400">Questions business owners ask</p><h2 className="mt-3 text-3xl font-black text-white md:text-4xl">AI Search Visibility FAQs</h2></div>
            <div className="grid gap-5 md:grid-cols-2">
              {AI_SEARCH_FAQS.map((faq) => <article key={faq.question} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6"><h3 className="text-xl font-bold text-white">{faq.question}</h3><p className="mt-3 leading-relaxed text-slate-400">{faq.answer}</p></article>)}
            </div>
          </div>
        </section>
        <section className="bg-white py-20 text-slate-900">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-3xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-700">Learn before you buy</p>
              <h2 className="mt-3 text-3xl font-black md:text-4xl">Two lessons explain what changed and why ordinary SEO work is not enough by itself.</h2>
            </div>
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <Link to="/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search" className="group rounded-2xl border border-slate-200 bg-slate-50 p-7 transition hover:border-emerald-300 hover:shadow-lg">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">GEO lesson</p>
                <h3 className="mt-3 text-2xl font-black">What Is GEO? Getting Your Business Ready for AI Search</h3>
                <p className="mt-3 leading-relaxed text-slate-600">A plainspoken introduction to Generative Engine Optimization and what a business needs to become easier for AI systems to understand.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-emerald-700">Read the lesson <ArrowRight className="h-4 w-4" /></span>
              </Link>
              <Link to="/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough" className="group rounded-2xl border border-slate-200 bg-slate-50 p-7 transition hover:border-emerald-300 hover:shadow-lg">
                <p className="text-sm font-bold uppercase tracking-[0.18em] text-emerald-700">NTA experience</p>
                <h3 className="mt-3 text-2xl font-black">I Asked AI to SEO My Website. Why Wasn’t That Enough?</h3>
                <p className="mt-3 leading-relaxed text-slate-600">Why a technically optimized site can still be difficult for AI systems to understand, retrieve and cite—and what deeper work changes that.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-emerald-700">Read the lesson <ArrowRight className="h-4 w-4" /></span>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-emerald-950/30 py-20 text-center">
          <div className="mx-auto max-w-4xl px-6"><h2 className="text-3xl font-black text-white md:text-4xl">You do not need to diagnose the search problem before we talk.</h2><p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">Bring the question: “Why aren’t people finding us?” We can start there, understand the larger business, and decide what belongs on the Roadmap.</p><Link to="/start" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-8 py-4 font-bold text-white transition hover:bg-emerald-500">Start a Free Growth Conversation <ArrowRight className="h-5 w-5" /></Link></div>
        </section>
        <QuestionDiscovery page="/ai-seo" />
      </main>
      <ServiceQuestionLinks servicePath="/ai-seo" />
      <SiteFooter />
    </div>
  );
}