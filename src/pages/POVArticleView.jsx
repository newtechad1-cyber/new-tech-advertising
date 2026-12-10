import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, BookOpen, Brain, PlayCircle, Library, Activity } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import SEOHead from '@/components/shared/SEOHead';
import ContentNextSteps from '@/components/knowledge/ContentNextSteps';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import { pointOfViewArticles, povReadingTime } from '@/data/povArticles';

// Knowledge Library destinations offered under "Continue Learning".
// `kind` tells the reader whether the link opens one lesson or a whole collection.
const relatedLessonsCatalog = {
  "why-nta-exists": { title: "Why NTA Exists", path: "/knowledge/business-foundations/why-nta-exists", kind: "Knowledge Library lesson" },
  "business-foundations": { title: "Business Foundations", path: "/knowledge/business-foundations", kind: "Knowledge Library collection" },
  "digital-trust": { title: "What Is Digital Trust?", path: "/knowledge/what-is-digital-trust", kind: "Knowledge Library collection" },
  "truth-about-growth": { title: "The Truth About Business Growth", path: "/knowledge/truth-about-business-growth", kind: "Knowledge Library collection" },
  "ai-foundations": { title: "AI Foundations for Small Business", path: "/knowledge/ai-foundations", kind: "Knowledge Library collection" },
  "ai-not-a-monster": { title: "AI Does Not Have to Be a Monster", path: "/knowledge/ai-foundations/ai-does-not-have-to-be-a-monster", kind: "Knowledge Library lesson" },
};

// The site has no Tailwind typography plugin, so `prose` classes do nothing.
// Style each markdown element directly. Article sections are written as ###
// in the data; they render as <h2> so the outline goes H1 -> H2 without a gap.
const markdownComponents = {
  h1: ({ node: _n, ...props }) => <h2 className="mt-14 mb-5 text-2xl md:text-3xl font-bold leading-snug text-white" {...props} />,
  h2: ({ node: _n, ...props }) => <h2 className="mt-14 mb-5 text-2xl md:text-3xl font-bold leading-snug text-white" {...props} />,
  h3: ({ node: _n, ...props }) => <h2 className="mt-14 mb-5 text-2xl md:text-3xl font-bold leading-snug text-white" {...props} />,
  h4: ({ node: _n, ...props }) => <h3 className="mt-10 mb-4 text-xl font-bold text-white" {...props} />,
  p: ({ node: _n, ...props }) => <p className="mb-6 text-lg leading-8 text-slate-300" {...props} />,
  ul: ({ node: _n, ...props }) => <ul className="mb-6 ml-6 list-disc space-y-2 text-lg leading-8 text-slate-300 marker:text-blue-400" {...props} />,
  ol: ({ node: _n, ...props }) => <ol className="mb-6 ml-6 list-decimal space-y-2 text-lg leading-8 text-slate-300 marker:text-blue-400" {...props} />,
  li: ({ node: _n, ...props }) => <li className="pl-1" {...props} />,
  blockquote: ({ node: _n, ...props }) => <blockquote className="my-8 border-l-4 border-blue-500 bg-slate-900/60 py-4 pl-6 pr-4 text-xl italic text-white [&>p]:mb-0 [&>p]:text-white" {...props} />,
  strong: ({ node: _n, ...props }) => <strong className="font-semibold text-white" {...props} />,
  em: ({ node: _n, ...props }) => <em className="italic" {...props} />,
  a: ({ node: _n, href = '', ...props }) => (href.startsWith('/')
    ? <Link to={href} className="font-medium text-blue-400 underline underline-offset-4 hover:text-blue-300" {...props} />
    : <a href={href} className="font-medium text-blue-400 underline underline-offset-4 hover:text-blue-300" target="_blank" rel="noopener noreferrer" {...props} />),
  hr: () => <hr className="my-12 border-slate-800" />,
};

export default function POVArticleView() {
  const { slug } = useParams();

  const currentIndex = pointOfViewArticles.findIndex(a => a.slug === slug);
  const article = pointOfViewArticles[currentIndex];

  if (!article) {
    return <Navigate to="/point-of-view" replace />;
  }

  const total = pointOfViewArticles.length;
  const isLast = currentIndex === total - 1;
  const nextArticle = !isLast ? pointOfViewArticles[currentIndex + 1] : null;
  const prevArticle = currentIndex > 0 ? pointOfViewArticles[currentIndex - 1] : null;
  const relatedLessons = (article.relatedLessonIds || []).map(id => ({ id, ...relatedLessonsCatalog[id] })).filter(l => l.path);

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 font-sans selection:bg-blue-500/30">
      <SEOHead
        title={article.seoTitle || `${article.title} | The NTA Point of View`}
        description={article.metaDescription || article.description}
      />
      <MarketingNav />
      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 scroll-mt-16 focus:outline-none">
        <article>
          {/* Article Header */}
          <header className="pt-32 pb-12 px-6 border-b border-slate-800 bg-slate-900/30">
            <div className="max-w-3xl mx-auto">
              <Link to="/point-of-view" className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm font-medium mb-8">
                <ArrowLeft className="w-4 h-4" /> The NTA Point of View
              </Link>

              {/* Journey progress */}
              <nav aria-label="Point of View articles" className="mb-6">
                <ol className="flex items-center gap-1.5">
                  {pointOfViewArticles.map((a, i) => (
                    <li key={a.slug} className="flex-1">
                      <Link
                        to={`/point-of-view/${a.slug}`}
                        aria-label={`Article ${a.order}: ${a.title}`}
                        aria-current={i === currentIndex ? 'page' : undefined}
                        className={`block h-1.5 rounded-full transition-colors ${i < currentIndex ? 'bg-blue-500/60 hover:bg-blue-400' : i === currentIndex ? 'bg-blue-400' : 'bg-slate-800 hover:bg-slate-600'}`}
                      />
                    </li>
                  ))}
                </ol>
              </nav>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mb-6">
                <span className="bg-blue-900/40 text-blue-400 text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border border-blue-500/30">
                  Article {article.order} of {total}
                </span>
                <span className="text-slate-500 text-sm font-medium">{povReadingTime(article)}</span>
              </div>

              <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
                {article.title}
              </h1>
              <p className="text-xl text-slate-400 mb-8">{article.subtitle}</p>

              <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex gap-4 items-start">
                <Brain className="w-6 h-6 text-amber-400 shrink-0 mt-1" aria-hidden="true" />
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">The question this answers</p>
                  <p className="text-slate-200 font-medium">{article.questionAnswered}</p>
                </div>
              </div>
            </div>
          </header>

          {/* Article Content */}
          <div className="py-16 px-6">
            <div className="max-w-3xl mx-auto [&>h2:first-child]:mt-0">
              <ReactMarkdown components={markdownComponents}>{article.content}</ReactMarkdown>
              {article.fullVersionPath && (
                <aside className="mt-12 rounded-2xl border border-slate-800 bg-slate-900/60 p-6">
                  <p className="text-slate-300">
                    This is the Point of View version of a longer essay. If you want the complete story, with more of the examples behind it,{' '}
                    <Link to={article.fullVersionPath} className="font-medium text-blue-400 underline underline-offset-4 hover:text-blue-300">
                      read the full-length version
                    </Link>.
                  </p>
                </aside>
              )}
            </div>
          </div>
        </article>

        {/* Continue the journey: next article first, so the reading path is the obvious action */}
        <section aria-labelledby="pov-next-heading" className="py-12 px-6 border-t border-slate-800">
          <div className="max-w-3xl mx-auto">
            {!isLast ? (
              <div className="flex flex-col sm:flex-row items-center justify-between gap-6 bg-slate-900 p-8 rounded-3xl border border-slate-800">
                <div className="text-center sm:text-left">
                  <p className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Up next · Article {nextArticle.order} of {total}</p>
                  <h2 id="pov-next-heading" className="text-white font-bold text-xl">{nextArticle.title}</h2>
                  <p className="text-slate-400 text-sm mt-2">{nextArticle.questionAnswered}</p>
                </div>
                <Link to={`/point-of-view/${nextArticle.slug}`} className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-colors">
                  Read next <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              <div className="bg-gradient-to-br from-slate-900 to-slate-950 p-8 md:p-12 rounded-3xl border border-slate-800 text-center">
                <h2 id="pov-next-heading" className="text-3xl font-bold text-white mb-4">You Have Completed the NTA Point of View</h2>
                <p className="text-slate-400 mb-10 max-w-xl mx-auto">You now understand why we built NTA, how we view AI, and why we believe your business needs a connected system.</p>

                <div className="grid sm:grid-cols-3 gap-4">
                  <Link to="/knowledge" className="bg-slate-900 border border-slate-800 hover:border-blue-500 p-6 rounded-2xl group transition-colors">
                    <BookOpen className="w-6 h-6 text-blue-400 mx-auto mb-3" aria-hidden="true" />
                    <p className="text-white font-bold text-sm mb-1">Keep Learning</p>
                    <p className="text-slate-500 text-xs">Knowledge Library</p>
                  </Link>
                  <Link to="/business-score" className="bg-slate-900 border border-slate-800 hover:border-indigo-500 p-6 rounded-2xl group transition-colors">
                    <Activity className="w-6 h-6 text-indigo-400 mx-auto mb-3" aria-hidden="true" />
                    <p className="text-white font-bold text-sm mb-1">Understand Your Business</p>
                    <p className="text-slate-500 text-xs">NTA Business Score</p>
                  </Link>
                  <Link to="/growth-conversation" className="bg-slate-900 border border-slate-800 hover:border-emerald-500 p-6 rounded-2xl group transition-colors">
                    <PlayCircle className="w-6 h-6 text-emerald-400 mx-auto mb-3" aria-hidden="true" />
                    <p className="text-white font-bold text-sm mb-1">Get Help Building It</p>
                    <p className="text-slate-500 text-xs">Growth Conversation</p>
                  </Link>
                </div>
              </div>
            )}

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
              {prevArticle ? (
                <Link to={`/point-of-view/${prevArticle.slug}`} className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Previous: {prevArticle.title}
                </Link>
              ) : <span />}
              <Link to="/point-of-view" className="text-slate-400 hover:text-white transition-colors font-medium">
                See all {total} articles
              </Link>
            </div>
          </div>
        </section>

        {/* Go deeper in the Knowledge Library */}
        {relatedLessons.length > 0 && (
          <section aria-labelledby="pov-related-heading" className="py-12 px-6 border-t border-slate-800/50 bg-slate-900/30">
            <div className="max-w-3xl mx-auto">
              <h2 id="pov-related-heading" className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <Library className="w-5 h-5 text-blue-400" aria-hidden="true" /> Go Deeper in the Knowledge Library
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {relatedLessons.map(lesson => (
                  <Link key={lesson.id} to={lesson.path} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-600 transition-colors group">
                    <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">{lesson.kind}</p>
                    <p className="text-slate-200 font-medium group-hover:text-blue-400 transition-colors">{lesson.title}</p>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="px-6 py-12">
          <div className="mx-auto max-w-3xl">
            <ContentNextSteps title={article.title} path={'/point-of-view/' + article.slug} />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
