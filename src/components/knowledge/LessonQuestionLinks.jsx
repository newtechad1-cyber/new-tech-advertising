import { Link, useLocation } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { getQuestionsLeadingToLesson } from '@/data/lessonDoorways';
import { getKnowledgeQuestionPath } from '@/data/knowledgeQuestions';

// Shows, at the end of any lesson, the owner questions whose answers lead here.
// Lessons with a curated doorway render LessonDoorwayQuestions themselves, so
// this block stays empty for them.
export default function LessonQuestionLinks() {
  const { pathname } = useLocation();
  const questions = getQuestionsLeadingToLesson(pathname);
  if (!questions.length) return null;

  return (
    <aside className="not-prose my-12 rounded-2xl border border-slate-800 bg-slate-900/50 p-6 md:p-8" aria-labelledby="lesson-questions-heading">
      <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-400">Explore another angle</p>
      <h2 id="lesson-questions-heading" className="mb-3 text-2xl font-black text-white">Questions this lesson helps answer</h2>
      <p className="mb-6 leading-7 text-slate-400">Owners often arrive at this idea through one of these questions. Each has a short, practical answer.</p>
      <ul className="grid gap-3 sm:grid-cols-2">
        {questions.map((question) => (
          <li key={question.slug}>
            <Link to={getKnowledgeQuestionPath(question)} className="flex h-full items-center justify-between gap-3 rounded-xl border border-slate-700 bg-slate-950/60 p-4 font-semibold text-blue-300 hover:border-blue-400 hover:text-white">
              {question.question}<ArrowRight className="h-4 w-4 flex-shrink-0" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
