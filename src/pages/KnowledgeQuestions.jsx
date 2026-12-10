import { useState } from 'react';
import { Link } from 'react-router-dom';
import BusinessAnswerFinder from '@/components/knowledge/BusinessAnswerFinder';
import { ArrowRight, BookOpen, MessageCircleQuestion, Sparkles, TrendingUp } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import {
  askingNowQuestions,
  firstQuestionDoorwaySlugs,
  knowledgeQuestionGroups,
  knowledgeQuestions,
  getKnowledgeQuestionPath
} from '@/data/knowledgeQuestions';
import { lessonDoorways } from '@/data/lessonDoorways';

export default function KnowledgeQuestions() {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('all');
  const filtering = Boolean(query.trim()) || topic !== 'all';
  const doorwayPriority = new Map(firstQuestionDoorwaySlugs.map((slug, index) => [slug, index]));
  const questionsByGroup = knowledgeQuestionGroups.map((group) => ({
    ...group,
    questions: knowledgeQuestions
      .filter((question) => question.group === group.id)
      .sort((a, b) => (doorwayPriority.get(a.slug) ?? Number.MAX_SAFE_INTEGER) - (doorwayPriority.get(b.slug) ?? Number.MAX_SAFE_INTEGER))
  }));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col">
      <SEOHead
        title="Small Business Questions About AI, Marketing, and Growth | NTA"
        description="Plainspoken answers to practical small-business questions about AI, customers, websites, follow-up, marketing, trust, and growth."
        canonical="https://newtechadvertising.com/knowledge/questions"
        collectionData={{
          name: 'NTA Small Business Question Library',
          description: 'Plainspoken answers and connected NTA teaching for the practical AI, marketing, trust, and local-growth questions small-business owners actually ask.',
          numberOfItems: knowledgeQuestions.length,
          hasPart: knowledgeQuestions.map((question) => ({
            name: question.question,
            url: getKnowledgeQuestionPath(question)
          }))
        }}
      />
      <MarketingNav />

      <main className="flex-grow">
        <header className="relative border-b border-slate-800 bg-slate-900/40 px-6 pt-24 pb-6">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(37,99,235,0.18),_transparent_52%)] pointer-events-none" />
          <div className="relative max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/25 bg-blue-500/10 px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-blue-300 mb-4">
              <MessageCircleQuestion className="w-4 h-4" />
              Start with your question
            </div>
            <h1 className="text-3xl md:text-5xl font-black leading-tight text-white mb-4">
              Find an answer for your business
            </h1>
            <p className="text-lg leading-relaxed text-slate-300 max-w-3xl mx-auto">
              Practical answers from Rick Hesse’s business experience, customer conversations and work with AI. Search your question or choose a familiar problem below.
            </p>
          </div>
        </header>

        {askingNowQuestions.length > 0 && (
          <section aria-labelledby="asking-now-heading" className="border-b border-slate-800 bg-slate-950 px-6 py-8">
            <div className="max-w-5xl mx-auto">
              <div className="mb-4 flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <h2 id="asking-now-heading" className="text-xs font-bold uppercase tracking-widest text-blue-300">Questions owners are asking right now</h2>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {askingNowQuestions.map((question) => (
                  <li key={question.slug}>
                    <Link
                      to={getKnowledgeQuestionPath(question)}
                      className="flex h-full min-h-12 items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm font-semibold leading-snug text-slate-100 transition-colors hover:border-blue-500/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-400"
                    >
                      <span>{question.question}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-blue-400" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        <BusinessAnswerFinder query={query} setQuery={setQuery} topic={topic} setTopic={setTopic} />

        {!filtering && <>
        <section className="px-6 py-12 border-b border-slate-800 bg-slate-950">
          <div className="max-w-5xl mx-auto grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <Sparkles className="w-5 h-5 text-blue-400 mb-3" />
              <h2 className="font-bold text-white mb-2">Get a clear starting point</h2>
              <p className="text-sm leading-6 text-slate-400">Each answer begins with the short version before it leads you into a deeper lesson.</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <BookOpen className="w-5 h-5 text-blue-400 mb-3" />
              <h2 className="font-bold text-white mb-2">See the experience behind the answer</h2>
              <p className="text-sm leading-6 text-slate-400">Explore the lessons, examples and experience behind an answer when you want to understand the idea more fully.</p>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
              <ArrowRight className="w-5 h-5 text-blue-400 mb-3" />
              <h2 className="font-bold text-white mb-2">Choose one useful next step</h2>
              <p className="text-sm leading-6 text-slate-400">The goal is not more activity. It is a better next decision for the business you actually have.</p>
            </div>
          </div>
        </section>

        <section className="px-6 py-16 border-b border-slate-800 bg-slate-900/30">
          <div className="max-w-6xl mx-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">Follow an idea</p>
            <h2 className="text-3xl font-black text-white mb-3">Many questions. A deeper lesson.</h2>
            <p className="max-w-3xl leading-7 text-slate-400 mb-8">Start with the question that sounds like yours. Each answer stands on its own and connects to the full teaching when you want to go deeper.</p>
            <div className="grid gap-6 lg:grid-cols-2">
              {lessonDoorways.map((doorway) => (
                <div id={doorway.id} key={doorway.id} className="scroll-mt-24 rounded-2xl border border-blue-500/20 bg-slate-950/70 p-7">
                  <h3 className="text-2xl font-bold text-white mb-3">{doorway.title}</h3>
                  <p className="leading-7 text-slate-400 mb-5">{doorway.description}</p>
                  <ul className="space-y-3 mb-6">
                    {doorway.questionSlugs.map((slug) => {
                      const question = knowledgeQuestions.find((item) => item.slug === slug);
                      return question && <li key={slug}><Link to={getKnowledgeQuestionPath(question)} className="text-blue-300 hover:text-white hover:underline">{question.question}</Link></li>;
                    })}
                  </ul>
                  <Link to={doorway.lessonPath} className="inline-flex items-center gap-2 font-bold text-white hover:text-blue-300">
                    Read the full lesson <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>

        {questionsByGroup.map((group) => (
          <section key={group.id} className="px-6 py-16 border-b border-slate-900">
            <div className="max-w-6xl mx-auto">
              <div className="max-w-3xl mb-9">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">NTA Knowledge Library</p>
                <h2 className="text-3xl font-black text-white mb-3">{group.title}</h2>
                <p className="leading-7 text-slate-400">{group.description}</p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                {group.questions.map((question) => (
                  <article key={question.slug} className="flex flex-col rounded-2xl border border-slate-800 bg-slate-900/55 p-6 transition-colors hover:border-blue-500/50 hover:bg-slate-900">
                    <h3 className="text-xl font-bold leading-snug text-white mb-3">
                      <Link to={getKnowledgeQuestionPath(question)} className="hover:text-blue-300 transition-colors">
                        {question.question}
                      </Link>
                    </h3>
                    <p className="leading-7 text-slate-400 flex-grow">{question.answer}</p>
                    <Link to={getKnowledgeQuestionPath(question)} className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300">
                      Read the answer <ArrowRight className="w-4 h-4" />
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>
        ))}

        </>}

        <section className="px-6 py-16 bg-slate-900/45">
          <div className="max-w-3xl mx-auto rounded-3xl border border-blue-500/20 bg-gradient-to-br from-blue-950/35 to-slate-900 p-8 text-center">
            <h2 className="text-2xl font-black text-white mb-3">Want to follow the full learning journey?</h2>
            <p className="leading-7 text-slate-400 mb-6">The original Knowledge Library remains the place to explore the connected lessons in depth.</p>
            <Link to="/knowledge" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-500 transition-colors">
              Explore the Knowledge Library <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
