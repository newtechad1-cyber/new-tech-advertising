import { useState } from 'react';
import { Link } from 'react-router-dom';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';

export default function GrowthGuide() {
  const [question, setQuestion] = useState('');
  const openQuestion = (event) => {
    event.preventDefault();
    const draft = question.trim();
    if (!draft) return;
    window.dispatchEvent(new CustomEvent('nta:open-growth-guide', {
      detail: { source: 'growth_guide_page', title: 'Your business question', question: draft, path: '/growth-guide' }
    }));
  };
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SEOHead title="Your Digital Growth Guide™ | Conversational Entry to NTA" description="Ask Your Digital Growth Guide a question about your business, website, customers or practical AI. Begin with your question, read a useful answer, or contact Rick directly." />
      <MarketingNav />
      <main className="px-6 pb-20 pt-24">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-blue-300">Your Digital Growth Guide™</p>
          <h1 className="mt-4 text-4xl font-bold md:text-5xl">What would you like to talk through?</h1>
          <p className="mt-5 text-lg leading-8 text-slate-300">Start with what is happening in your business. You can ask about customers, your website, follow-up, practical AI, or something you have not figured out yet.</p>
          <form onSubmit={openQuestion} className="mt-8 space-y-4">
            <label htmlFor="guide-starting-question" className="block text-lg font-semibold">Your business question</label>
            <textarea id="guide-starting-question" name="question" required maxLength={500} rows={4} value={question} onChange={event => setQuestion(event.target.value)} aria-describedby="guide-question-help" placeholder="For example: People visit my website, but very few contact me." className="w-full rounded-xl border border-slate-600 bg-slate-900 p-4 text-base text-white placeholder:text-slate-400 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400" />
            <p id="guide-question-help" className="text-sm leading-6 text-slate-300">Your question opens as an editable draft. Choose Send in the Guide when you are ready to discuss it.</p>
            <button id="growth-guide-question-launcher" type="submit" aria-haspopup="dialog" className="min-h-11 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-500">Open my question in the Guide</button>
          </form>
          <div className="mt-8 flex flex-col gap-4 border-t border-slate-700 pt-6 sm:flex-row">
            <Link to="/knowledge/questions" className="font-semibold text-cyan-300 hover:underline">Prefer to read? Find an answer</Link>
            <Link to="/contact" className="font-semibold text-cyan-300 hover:underline">Talk with Rick directly</Link>
            <Link to="/work-with-nta" className="font-semibold text-cyan-300 hover:underline">See how NTA helps</Link>
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
