import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Clock, ArrowLeft } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import LessonArticle from '@/components/knowledge/LessonArticle';
import { AI_MIRROR_ARTICLE_CONTENT } from '@/data/aiMirrorArticle';

export default function AIHumanityArticle() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const content = AI_MIRROR_ARTICLE_CONTENT;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col">
      <SEOHead
        title="AI Is a Mirror, Not a God | New Tech Advertising"
        description="AI reflects the wisdom, contradictions, goodness, and brokenness of the people who created it. Rick Hesse explores why understanding AI requires discernment rather than blind trust or fear."
        canonical="/knowledge/ai-humanity/ai-is-a-mirror-not-a-god"
        articleData={{
          headline: "AI Is a Mirror, Not a God",
          description: "AI reflects the wisdom, contradictions, goodness, and brokenness of the people who created it. Rick Hesse explores why understanding AI requires discernment rather than blind trust or fear.",
          author: "Rick Hesse",
          publisher: "New Tech Advertising",
          datePublished: "2026-07-15"
        }}
      />
      <MarketingNav />

      <main className="flex-grow">
        {/* ARTICLE HEADER */}
        <article className="max-w-3xl mx-auto px-6 py-16">
          <nav className="flex items-center gap-2 text-sm text-slate-500 mb-10 overflow-x-auto whitespace-nowrap">
            <Link to="/knowledge" className="hover:text-white transition-colors">
              Knowledge Library
            </Link>
            <ChevronRight className="w-4 h-4 flex-shrink-0" />
            <Link to="/knowledge/ai-humanity" className="hover:text-white transition-colors">
              AI, Humanity & Responsibility
            </Link>
          </nav>

          <header className="mb-12 border-b border-slate-800 pb-10">
            <span className="text-indigo-400 font-bold tracking-widest uppercase text-xs mb-4 block">
              AI, Humanity & Responsibility
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-6">
              AI Is a Mirror, Not a God
            </h1>
            <h2 className="text-xl md:text-2xl text-slate-400 font-medium leading-relaxed mb-6">
              Why artificial intelligence contains both the best and the worst of humanity
            </h2>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>6–8 min read</span>
              </div>
              <span>•</span>
              <span>By Rick Hesse</span>
            </div>
          </header>

          {/* ARTICLE BODY */}
          <LessonArticle content={content} accent="purple" className="mb-16" />

          {/* KEY TAKEAWAY */}
          <div className="my-16 p-8 rounded-2xl bg-slate-900 border border-slate-800">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-4">Key Takeaway</h3>
            <p className="text-lg text-white font-medium leading-relaxed">
              AI is neither magic nor God. It is a powerful and imperfect reflection of the human knowledge, motives, wisdom, and brokenness used to create it. The right response is neither blind trust nor automatic fear. It is understanding, discernment, and personal responsibility.
            </p>
          </div>

          {/* REFLECTION QUESTIONS */}
          <div className="my-16 p-8 rounded-2xl bg-indigo-900/20 border border-indigo-800/30">
            <h3 className="text-xl font-bold text-white mb-6">Reflection Questions</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 flex-shrink-0" />
                <span>What do I believe AI can do that it cannot actually do?</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 flex-shrink-0" />
                <span>Am I afraid of AI itself, or of what people may choose to do with it?</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 flex-shrink-0" />
                <span>Where could AI help me think more clearly without replacing my judgment?</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 flex-shrink-0" />
                <span>How will I decide whether an AI-generated answer is trustworthy?</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-500 mt-2.5 flex-shrink-0" />
                <span>What responsibility should always remain with the person using the technology?</span>
              </li>
            </ul>
          </div>

          {/* NEXT STEP */}
          <div className="mt-16 pt-12 border-t border-slate-800">
            <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">Build Your Foundation</h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  If you are still learning what AI is, how it works, and how to use it responsibly in everyday business, continue with the AI Foundations collection.
                </p>
                <Link 
                  to="/knowledge/ai-foundations"
                  className="inline-flex bg-blue-600 hover:bg-blue-500 text-white font-bold px-6 py-3 rounded-xl transition-colors shadow-lg shadow-blue-600/20"
                >
                  Explore AI Foundations
                </Link>
              </div>
            </div>
          </div>
          
          <div className="mt-12 pt-8 text-center">
            <Link 
              to="/knowledge/ai-humanity"
              className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-300 font-medium transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> Back to AI, Humanity & Responsibility
            </Link>
          </div>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}