import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import BookStructuredData from '@/components/books/BookStructuredData';
import { getBookByPath } from '@/data/bookSeo.js';
import PublicationSignupForm from '@/components/publishing/PublicationSignupForm';

const CHAPTERS = [
  'I Thought We Had Finished the Job',
  'The Person Behind the AI',
  'Give the Conversation Something Real to Work From',
  'Carry Less, Direct More',
  'Decide What the Work Is',
  'Show What Happened',
  'Make the Connections Worth Making',
  'Keep What the Work Teaches You',
  'Building Around the Way I Think',
  'I Could See It Before I Could Build It',
];

export default function IBuildWithAI() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200">
      <SEOHead title="AI Doesn't Build for Me; I Build With AI. | New Tech Advertising" description="Rick Hesse shares what decades of business experience and real work with AI taught him about thinking, communicating, solving problems, and building with technology." />
      <BookStructuredData book={getBookByPath('/i-build-with-ai')} />
      <MarketingNav />
      <main>
        <section className="relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.18),transparent_42%)]" />
          <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-32 lg:px-8 lg:pb-24">
            <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
              <div>
                <p className="mb-5 text-sm font-bold uppercase tracking-[0.18em] text-blue-300">A new book by Rick Hesse</p>
                <h1 className="text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">AI Doesn&rsquo;t Build for Me;<br /><span className="text-blue-300">I Build With AI.</span></h1>
                <p className="mt-5 text-xl font-medium leading-relaxed text-blue-100">What Real Business Work Taught Me About Using AI</p>
                <p className="mt-6 text-lg leading-8 text-slate-300">What if the most valuable thing you bring to artificial intelligence isn&rsquo;t your knowledge of technology, but everything you&rsquo;ve learned throughout your life?</p>
                <p className="mt-4 leading-7 text-slate-400">This is a personal and practical account of how business experience, human judgment, and conversation help turn ideas into useful work. A standalone companion to <Link to="/practical-ai-for-small-business" className="font-semibold text-blue-300 hover:underline">Practical AI for Small Business</Link>.</p>
                <p className="mt-4 text-sm font-semibold text-slate-300">Free digital edition · 10 chapters · 70 pages</p>
                <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                  <a href="#book-request" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white hover:bg-blue-500">Get the free book <ArrowRight className="h-4 w-4" /></a>
                  <Link to="/books" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-7 py-4 font-bold text-white hover:bg-slate-800">All NTA books <BookOpen className="h-4 w-4" /></Link>
                </div>
              </div>
              <div className="flex justify-center">
                <img src="https://media.base44.com/images/public/691f41a18de4a7f498c8f884/1b6c3960afa09783481645947da63c30_AI_Doesnt_Build_for_Me_Cover_Approved.png" alt="AI Doesn't Build for Me; I Build With AI. book cover by Rick Hesse" width="1024" height="1536" loading="eager" className="h-auto w-full max-w-[360px] rounded-xl object-contain shadow-2xl" />
              </div>
            </div>
          </div>
        </section>
        <section className="px-6 py-16">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold text-white">The vision came before the technology.</h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">Rick started a waterbed business in the 1980s with $4,000. Through decades of business experience, successes, failures, and continued learning, he developed an understanding of how businesses need to work. Today, AI is helping him put that understanding into practice.</p>
            <p className="mt-4 text-lg leading-8 text-slate-300">Through real experiences building websites, producing videos, developing advertising campaigns, and connecting business systems, this book explores how to ask better questions, check what actually happened, preserve what you learn, and make technology work with the way you think.</p>
            <p className="mt-4 text-lg leading-8 text-slate-300">For small-business owners, entrepreneurs, and anyone with experience and ideas they have never had the resources to pursue. No technical background is required.</p>
          </div>
        </section>
        <section className="border-y border-slate-800 bg-slate-900/40 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-center text-3xl font-bold text-white">Inside the book</h2>
            <p className="mt-4 text-center text-slate-300">Introduction: What I Bring to AI</p>
            <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CHAPTERS.map((chapter, i) => (
                <li key={chapter} className="flex items-start gap-4 rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600/15 text-sm font-bold text-blue-300">{i + 1}</span>
                  <span className="pt-1 font-semibold leading-snug text-white">{chapter}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>
        <section id="book-request" className="scroll-mt-24 px-6 py-16">
          <div className="mx-auto max-w-4xl rounded-3xl border border-blue-400/20 bg-blue-500/5 p-6 text-center sm:p-10 md:p-14">
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">Free digital edition</p>
            <h2 className="mt-4 text-3xl font-bold text-white">Read online or download the PDF</h2>
            <p className="mx-auto mt-5 mb-8 max-w-2xl text-lg leading-8 text-slate-300">Enter your details for immediate access to the complete book. Your request will be saved in the NTA subscriber system.</p>
            <PublicationSignupForm
              publicationTitle="AI Doesn't Build for Me; I Build With AI."
              publicationTag="i-build-with-ai"
              source="i_build_with_ai_free_download"
              accent="blue"
              showBusinessName={false}
              extraTags={['free-book-download']}
              consentContext="Requested free access to AI Doesn't Build for Me; I Build With AI. and agreed to receive related NTA publication updates."
              consentCheckboxText="I want to read this book and receive related NTA publication updates. I can unsubscribe at any time."
              successMessage="Thanks. Your request has been saved. You can read the complete book online or download the PDF below."
              downloadUrl="https://media.base44.com/files/public/691f41a18de4a7f498c8f884/2cacd9f8ac8960419007fb098d4f71c9_AI_Doesnt_Build_for_Me_I_Build_With_AI_Web_Edition.pdf"
              viewerUrl="https://media.base44.com/files/public/691f41a18de4a7f498c8f884/2cacd9f8ac8960419007fb098d4f71c9_AI_Doesnt_Build_for_Me_I_Build_With_AI_Web_Edition.pdf"
              downloadButtonLabel="Download the book (PDF)"
              readOnlineLabel="Read the book online"
              submitLabel="Get the free book"
            />
          </div>
        </section>
        <section className="border-t border-slate-800 px-6 py-14">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-2xl font-bold text-white">Keep learning with New Tech Advertising</h2>
            <p className="mt-4 leading-7 text-slate-300">Rick shares what he is learning through real business work in the Knowledge Library, NTA Journal, and Growth Show.</p>
            <div className="mt-6 flex flex-wrap justify-center gap-6">
              <Link className="font-semibold text-blue-300 hover:underline" to="/books">All books</Link>
              <Link className="font-semibold text-blue-300 hover:underline" to="/practical-ai-for-small-business">Practical AI for Small Business</Link>
              <Link className="font-semibold text-blue-300 hover:underline" to="/knowledge">Knowledge Library</Link>
              <Link className="font-semibold text-blue-300 hover:underline" to="/growth-show">Growth Show</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
