import { Link, useParams } from 'react-router-dom';
import PageNotFound from '@/lib/PageNotFound';
import { ArrowLeft, ArrowRight, BookOpen, ChevronRight, CircleCheck, User } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import { ContentNextSteps } from '@/components/knowledge/ContentNextSteps';
import {
  KNOWLEDGE_QUESTION_LAST_UPDATED,
  getKnowledgeQuestionBySlug,
  getKnowledgeQuestionPath,
  getRelatedKnowledgeQuestions
} from '@/data/knowledgeQuestions';
import { getQuestionExperience } from '@/data/questionExperience';
import { getDoorwayForQuestion } from '@/data/lessonDoorways';


function ExperienceCard({ eyebrow, title, description, to, href, label }) {
  const content = (
    <>
      <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-3">{eyebrow}</p>
      <h3 className="font-bold leading-snug text-white group-hover:text-blue-300 transition-colors">{title}</h3>
      {description && <p className="mt-3 text-sm leading-6 text-slate-400">{description}</p>}
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-blue-400">
        {label || 'Explore it'} <ArrowRight className="w-4 h-4" />
      </span>
    </>
  );

  const className = "group rounded-2xl border border-slate-800 bg-slate-950/70 p-5 hover:border-blue-500/60 hover:bg-slate-950 transition-colors";

  if (href) {
    return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>;
  }

  return <Link to={to} className={className}>{content}</Link>;
}

export default function KnowledgeQuestion({ questionSlugOverride }) {
  const { questionSlug } = useParams();
  const question = getKnowledgeQuestionBySlug(questionSlugOverride || questionSlug);

  if (!question) {
    return <PageNotFound />;
  }

  const relatedQuestions = getRelatedKnowledgeQuestions(question);
  const experience = getQuestionExperience(question.slug);
  const doorway = getDoorwayForQuestion(question.slug);
  const otherResources = question.resources.filter((resource) => resource.path !== doorway?.lessonPath);
  const questionPath = getKnowledgeQuestionPath(question);
  const canonical = 'https://newtechadvertising.com' + questionPath;
  const updatedDate = question.updatedDate || KNOWLEDGE_QUESTION_LAST_UPDATED;
  const updatedLabel = new Date(updatedDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col">
      <SEOHead
        title={question.seoTitle}
        description={question.description}
        canonical={canonical}
        faqs={[{ question: question.question, answer: question.answer }]}
        articleData={{
          title: question.question,
          description: question.description,
          author: 'Rick Hesse',
          datePublished: question.publishedDate || updatedDate,
          dateModified: updatedDate,
          slug: questionPath
        }}
        learningData={{
          name: question.question,
          description: question.description,
          educationalLevel: 'Beginner',
          learningResourceType: 'Q&A lesson'
        }}
      />
      <MarketingNav />

      <main className="flex-grow">
        <article>
          <header className="border-b border-slate-800 bg-slate-900/45 px-6 pt-24 pb-14">
            <div className="max-w-3xl mx-auto">
              <nav className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pb-2 text-sm text-slate-500 mb-8" aria-label="Breadcrumb">
                <Link to="/knowledge" className="inline-flex items-center gap-1 hover:text-white transition-colors">
                  <BookOpen className="w-4 h-4" /> Knowledge Library
                </Link>
                <ChevronRight className="w-3 h-3 flex-shrink-0" />
                <Link to="/knowledge/questions" className="hover:text-white transition-colors">Questions</Link>
                <ChevronRight className="w-3 h-3 flex-shrink-0" />
                <span className="text-slate-300">Answer</span>
              </nav>

              <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Small-business question</p>
              <h1 className="text-4xl md:text-5xl font-black leading-tight text-white mb-6">{question.question}</h1>
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <div className="w-9 h-9 rounded-full border border-slate-700 bg-slate-800 flex items-center justify-center text-slate-400">
                  <User className="w-4 h-4" />
                </div>
                <p>By Rick Hesse <span className="mx-1.5">·</span><time dateTime={updatedDate}>Updated {updatedLabel}</time></p>
              </div>
            </div>
          </header>

          <section className="px-6 py-12">
            <div className="max-w-3xl mx-auto">
              <div className="rounded-3xl border border-blue-500/25 bg-gradient-to-br from-blue-950/45 to-slate-900 p-7 md:p-9">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-4">Short answer</p>
                <h2 className="text-2xl md:text-3xl font-black leading-tight text-white mb-4">The short answer</h2>
                <p className="speakable text-lg md:text-xl leading-8 text-slate-200">{question.answer}</p>
              </div>

              <div className="mt-12">
                <h2 className="text-2xl font-black text-white mb-4">Where this fits in a real small business</h2>
                <p className="leading-8 text-slate-300">{question.context}</p>
              </div>

              <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900/55 p-6">
                <div className="flex gap-3">
                  <CircleCheck className="w-5 h-5 mt-0.5 flex-shrink-0 text-blue-400" />
                  <div>
                    <h2 className="text-lg font-bold text-white mb-2">One useful next step</h2>
                    <p className="leading-7 text-slate-400">{question.nextStep}</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {experience?.guide?.sections?.length > 0 && (
            <section className="px-6 pb-12" aria-labelledby="question-guide-heading">
              <div className="max-w-3xl mx-auto">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">The full guide</p>
                <h2 id="question-guide-heading" className="sr-only">The full guide</h2>
                {experience.guide.sections.map((section) => (
                  <div key={section.heading} className="mt-10 first:mt-4">
                    <h2 className="text-2xl font-black text-white mb-4">{section.heading}</h2>
                    {(section.paragraphs || []).map((paragraph) => (
                      <p key={paragraph} className="leading-8 text-slate-300 mb-4">{paragraph}</p>
                    ))}
                    {section.steps?.length > 0 && (
                      <ol className="mt-2 space-y-3 list-decimal pl-6 text-slate-300 leading-7">
                        {section.steps.map((step) => <li key={step}>{step}</li>)}
                      </ol>
                    )}
                  </div>
                ))}
                {experience.guide.mistakes?.items?.length > 0 && (
                  <div className="mt-10 rounded-2xl border border-amber-500/25 bg-amber-950/20 p-6">
                    <h2 className="text-xl font-black text-white mb-4">{experience.guide.mistakes.heading}</h2>
                    <ul className="space-y-3 list-disc pl-6 text-slate-300 leading-7">
                      {experience.guide.mistakes.items.map((item) => <li key={item}>{item}</li>)}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {experience?.examples?.length > 0 && (
            <section className="border-y border-slate-800 bg-slate-900/30 px-6 py-12">
              <div className="max-w-3xl mx-auto">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">Practical examples</p>
                <h2 className="text-2xl font-black text-white mb-7">What this can look like in the real work</h2>
                <div className="grid gap-4">
                  {experience.examples.map((example) => (
                    <div key={example.title} className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6">
                      <h3 className="font-bold text-white mb-2">{example.title}</h3>
                      <p className="leading-7 text-slate-400">{example.text}</p>
                      {example.link && <Link to={example.link.path} className="mt-4 inline-flex items-center gap-2 font-semibold text-blue-300 underline underline-offset-4">{example.link.label}<ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>}
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {experience?.worksheet && (
            <section className="border-b border-slate-800 px-6 py-12" aria-labelledby="question-worksheet-heading">
              <div className="max-w-4xl mx-auto">
                <h2 id="question-worksheet-heading" className="text-2xl font-black text-white mb-4">{experience.worksheet.title}</h2>
                <p className="leading-7 text-slate-300 mb-6">{experience.worksheet.introduction}</p>
                <p className="mb-3 text-xs leading-5 text-slate-400 sm:hidden">Swipe across the table to compare both approaches.</p>
                <div className="overflow-x-auto rounded-2xl border border-slate-700">
                  <table className="w-full min-w-[36rem] text-left text-sm">
                    <caption className="sr-only">{experience.worksheet.title}</caption>
                    <thead className="bg-slate-800 text-white">
                      <tr>
                        {experience.worksheet.columns.map((column) => <th key={column} scope="col" className="px-4 py-3 font-bold">{column}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {experience.worksheet.rows.map((row) => (
                        <tr key={row[0]} className="border-t border-slate-700 even:bg-slate-900/60">
                          <th scope="row" className="px-4 py-3 align-top font-semibold text-slate-200">{row[0]}</th>
                          {row.slice(1).map((cell, index) => <td key={index} className="px-4 py-3 align-top leading-6 text-slate-300">{cell}</td>)}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-5 text-sm leading-7 text-slate-400">{experience.worksheet.note}</p>
              </div>
            </section>
          )}

          {(experience?.aiCanHelp || experience?.aiCannotHelp) && (
            <section className="px-6 py-12">
              <div className="max-w-4xl mx-auto">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">Keep the role clear</p>
                <h2 className="text-2xl font-black text-white mb-7">What AI can and cannot help with</h2>
                <div className="grid gap-5 md:grid-cols-2">
                  {experience.aiCanHelp && (
                    <div className="rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-6">
                      <h3 className="font-bold text-white mb-3">AI can help with</h3>
                      <p className="leading-7 text-slate-300">{experience.aiCanHelp}</p>
                    </div>
                  )}
                  {experience.aiCannotHelp && (
                    <div className="rounded-2xl border border-amber-500/20 bg-amber-500/5 p-6">
                      <h3 className="font-bold text-white mb-3">AI cannot replace</h3>
                      <p className="leading-7 text-slate-300">{experience.aiCannotHelp}</p>
                    </div>
                  )}
                </div>
              </div>
            </section>
          )}

          {doorway && (
            <section className="border-t border-blue-500/20 bg-blue-950/20 px-6 py-12">
              <div className="max-w-3xl mx-auto rounded-2xl border border-blue-500/30 bg-slate-950/70 p-7">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-3">The lesson behind this question</p>
                <h2 className="text-2xl font-black text-white mb-3">{doorway.lessonTitle}</h2>
                <p className="leading-7 text-slate-300 mb-5">{doorway.description}</p>
                <Link to={doorway.lessonPath} className="inline-flex items-center gap-2 font-bold text-blue-300 hover:text-white">
                  Read the full lesson <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </section>
          )}

          {otherResources.length > 0 && <section className="border-t border-slate-800 bg-slate-900/40 px-6 py-12">
            <div className="max-w-4xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">Go deeper</p>
              <h2 className="text-2xl font-black text-white mb-3">Explore the teaching behind this answer</h2>
              <p className="leading-7 text-slate-400 mb-7">These NTA resources explain the connected ideas without asking you to start over from the beginning.</p>
              <div className="grid gap-4 md:grid-cols-3">
                {otherResources.map((resource) => (
                  <ExperienceCard key={resource.path} eyebrow="NTA lesson" title={resource.title} to={resource.path} />
                ))}
              </div>
            </div>
          </section>}

          {(experience?.video || experience?.caseStudy || experience?.service) && (
            <section className="px-6 py-12">
              <div className="max-w-4xl mx-auto">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">See the connected work</p>
                <h2 className="text-2xl font-black text-white mb-7">Related video, proof, and help when it fits</h2>
                <div className="grid gap-4 md:grid-cols-3">
                  {experience.video && (
                    <ExperienceCard
                      eyebrow="Related NTA video"
                      title={experience.video.title}
                      description={experience.video.description}
                      href={experience.video.href}
                      label="Watch the video"
                    />
                  )}
                  {experience.caseStudy && (
                    <ExperienceCard
                      eyebrow="Related case study"
                      title={experience.caseStudy.title}
                      description={experience.caseStudy.description}
                      to={experience.caseStudy.path}
                      label="Read the case study"
                    />
                  )}
                  {experience.service && (
                    <ExperienceCard
                      eyebrow="When human help fits"
                      title={experience.service.title}
                      description={experience.service.description}
                      to={experience.service.path}
                      label={experience.service.label}
                    />
                  )}
                </div>
              </div>
            </section>
          )}

          <section className="border-y border-blue-500/15 bg-blue-950/20 px-6 py-14">
            <div className="max-w-3xl mx-auto">
              <ContentNextSteps title={question.question} path={questionPath} />
            </div>
          </section>

          <section className="px-6 py-12">
            <div className="max-w-4xl mx-auto">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-3">Keep exploring</p>
              <h2 className="text-2xl font-black text-white mb-6">Related questions</h2>
              <div className="grid gap-4 md:grid-cols-3">
                {relatedQuestions.map((relatedQuestion) => (
                  <Link key={relatedQuestion.slug} to={getKnowledgeQuestionPath(relatedQuestion)} className="rounded-2xl border border-slate-800 bg-slate-900/55 p-5 hover:border-blue-500/60 transition-colors">
                    <h3 className="font-bold leading-snug text-white mb-3">{relatedQuestion.question}</h3>
                    <span className="inline-flex items-center gap-1.5 text-sm font-bold text-blue-400">Read the answer <ArrowRight className="w-4 h-4" /></span>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          <nav className="border-t border-slate-800 bg-slate-900/35 px-6 py-8" aria-label="Question navigation">
            <div className="max-w-3xl mx-auto flex flex-col gap-4 sm:flex-row sm:justify-between">
              <Link to="/knowledge/questions" className="inline-flex items-center gap-2 text-sm font-bold text-slate-300 hover:text-white">
                <ArrowLeft className="w-4 h-4" /> All small-business questions
              </Link>
              <Link to="/knowledge" className="inline-flex items-center gap-2 text-sm font-bold text-blue-400 hover:text-blue-300">
                Explore the full Knowledge Library <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </article>
      </main>

      <SiteFooter />
    </div>
  );
}