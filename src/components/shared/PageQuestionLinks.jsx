import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { PAGE_QUESTION_LINKS } from '@/data/pageQuestionLinks';
import { getKnowledgeQuestionBySlug, getKnowledgeQuestionPath } from '@/data/knowledgeQuestions';

// The short answer's first sentence; descriptions are trimmed for search snippets.
export const firstSentence = (text = '') => (String(text).match(/^.+?[.!?](?=\s|$)/) || [String(text)])[0];

// Client-first "questions owners ask" block for industry, town, case-study and
// hub pages. Each question opens its Knowledge Library answer, which then leads
// to the lesson behind it.
export default function PageQuestionLinks({ pagePath }) {
  const page = PAGE_QUESTION_LINKS[pagePath];
  const questions = (page?.questionSlugs || []).map(getKnowledgeQuestionBySlug).filter(Boolean);
  if (!questions.length) return null;

  return (
    <section className="border-t border-slate-800 bg-slate-950 px-6 py-16" aria-labelledby="page-questions-heading">
      <div className="mx-auto max-w-4xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-400">{page.eyebrow}</p>
        <h2 id="page-questions-heading" className="text-3xl font-black text-white">{page.heading}</h2>
        {page.introduction && <p className="mt-4 max-w-3xl leading-7 text-slate-300">{page.introduction}</p>}
        <ul className="mt-8 grid gap-3">
          {questions.map((question) => (
            <li key={question.slug}>
              <Link to={getKnowledgeQuestionPath(question)} className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-slate-200 transition-colors hover:border-blue-500/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400">
                <HelpCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-400" aria-hidden="true" />
                <span className="flex-1">
                  <span className="block font-semibold">{question.question}</span>
                  <span className="mt-1 block text-sm leading-6 text-slate-400">{firstSentence(question.answer)}</span>
                </span>
                <ArrowRight className="mt-0.5 h-5 w-5 flex-shrink-0 text-slate-500" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-slate-400">
          <Link to="/knowledge/questions" className="font-semibold text-blue-300 hover:text-blue-200">See every question in the Knowledge Library</Link>
        </p>
      </div>
    </section>
  );
}
