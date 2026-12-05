import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { QUESTION_DISCOVERY_PAGES } from '@/data/questionDiscovery';
import { getKnowledgeQuestionBySlug, getKnowledgeQuestionPath } from '@/data/knowledgeQuestions';

export default function QuestionDiscovery({ page }) {
  const group = QUESTION_DISCOVERY_PAGES.find(item => item.page === page);
  if (!group) return null;
  const questions = group.slugs.map(getKnowledgeQuestionBySlug).filter(Boolean);

  return (
    <section className="border-y border-slate-800 bg-slate-900/35 px-6 py-12" aria-labelledby="discovery-questions-heading">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Practical answers for your business</p>
        <h2 id="discovery-questions-heading" className="mt-3 text-3xl font-black leading-tight text-white">{group.heading}</h2>
        <p className="mt-4 max-w-3xl leading-7 text-slate-300">{group.introduction}</p>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {questions.map(question => (
            <Link key={question.slug} to={getKnowledgeQuestionPath(question)} className="flex flex-col rounded-2xl border border-slate-700 bg-slate-950/70 p-6 transition hover:border-cyan-400/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300">
              <h3 className="text-lg font-bold leading-7 text-white">{question.question}</h3>
              <p className="mt-3 flex-grow text-sm leading-6 text-slate-300">{question.description}</p>
              <span className="mt-5 inline-flex min-h-11 items-center gap-2 font-bold text-cyan-300">Read the answer <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
