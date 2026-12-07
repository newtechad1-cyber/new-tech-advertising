import { Link } from 'react-router-dom';
import { ArrowRight, HelpCircle } from 'lucide-react';
import { SERVICE_QUESTION_LINKS } from '@/data/serviceQuestionLinks';
import { getKnowledgeQuestionBySlug, getKnowledgeQuestionPath } from '@/data/knowledgeQuestions';

// "Questions owners ask" block for a service page. Links each service to the
// Knowledge Library answers that support it.
export default function ServiceQuestionLinks({ servicePath }) {
  const service = SERVICE_QUESTION_LINKS[servicePath];
  const questions = (service?.questionSlugs || []).map(getKnowledgeQuestionBySlug).filter(Boolean);
  if (!questions.length) return null;

  return (
    <section className="border-t border-slate-800 bg-slate-950 px-6 py-16" aria-labelledby="service-questions-heading">
      <div className="mx-auto max-w-4xl">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-400">From the Knowledge Library</p>
        <h2 id="service-questions-heading" className="text-3xl font-black text-white">Questions owners ask about this</h2>
        <ul className="mt-8 grid gap-3">
          {questions.map((question) => (
            <li key={question.slug}>
              <Link to={getKnowledgeQuestionPath(question)} className="flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-slate-200 transition-colors hover:border-blue-500/60 hover:text-white">
                <HelpCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-400" aria-hidden="true" />
                <span className="flex-1 font-semibold">{question.question}</span>
                <ArrowRight className="mt-0.5 h-5 w-5 flex-shrink-0 text-slate-500" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
