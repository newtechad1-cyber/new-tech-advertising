import LearningFormatNav from '@/components/knowledge/LearningFormatNav';
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle, PlayCircle, BookMarked, BrainCircuit, Lightbulb, Users, Target, Search } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import QuestionDiscovery from '@/components/knowledge/QuestionDiscovery';
import { masterCurriculumMap, collectionsOrder } from '@/data/masterCurriculum';
import { flagshipArticleToolsVsSystem, flagshipArticleDIYToDFY } from '@/data/flagshipArticles';
import { getJourneyMemory, resetJourneyMemory } from '@/lib/journeyMemory';
import ReadWatchLearning from '@/components/knowledge/ReadWatchLearning';
import { lifetimeBusinessLesson8 as latestLesson } from '@/data/lifetimeBusinessLesson8';

const latestLessonPath = '/knowledge/what-a-lifetime-in-business-taught-me/' + latestLesson.slug;

export default function KnowledgeLibrary() {
  const memory = getJourneyMemory();
  const completedLessons = memory.completedModules || [];
  
  // Calculate progress
  const completedCount = completedLessons.filter(id => typeof id === 'number').length;
  const totalLessons = masterCurriculumMap.length;
  

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset your reading progress?")) {
      resetJourneyMemory();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-300 font-sans flex flex-col">
      <SEOHead
        title="NTA Knowledge Library | Source of the NTA Authority System"
        description="The approved public knowledge source behind the NTA Authority System: practical AI, business growth, customer trust, business systems, Q&A, videos, and connected lessons from Rick Hesse."
        collectionData={{
          name: "NTA Knowledge Library",
          description: "The approved public knowledge source behind the NTA Authority System, connecting practical AI, business growth, customer trust, business systems, Q&A, videos, and lessons from Rick Hesse.",
          numberOfItems: collectionsOrder.length,
          hasPart: collectionsOrder.map(col => ({
            name: col.title,
            url: `/knowledge/${col.slug}`
          }))
        }}
      />
      <MarketingNav />

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative pt-24 pb-16 px-6 text-center border-b border-slate-800">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-bold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wide">
              <BookOpen className="w-4 h-4" />
              The NTA Knowledge Library
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight mb-6">
              Understand How Businesses <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">Really Grow</span>
            </h1>

            <Link to="/knowledge/questions" className="mb-6 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300"><Search className="h-5 w-5" aria-hidden="true" /> Find an answer to your business question</Link>

            <p className="speakable text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed mb-5">
              Explore practical answers about customers, websites, marketing, AI and everyday work. The teaching draws on Rick Hesse’s business experience, customer conversations and the work he builds with AI.
            </p>
            <p className="text-base text-slate-400 max-w-3xl mx-auto leading-relaxed mb-8">
              Start with the situation you recognize. Short answers connect to fuller lessons, videos, Journal issues and real examples when you want to understand an idea more deeply.
            </p>

            <p className="text-sm text-slate-500 mb-10 max-w-xl mx-auto">
              You do not have to complete everything at once. Begin with the question that matters most to you, or follow the complete journey one lesson at a time.
            </p>

            <LearningFormatNav />
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to={latestLessonPath}
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl transition-all shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
              >
                <BookMarked className="w-5 h-5" /> Read the Latest Lesson
              </Link>
              <Link
                to="/learning-center/videos"
                className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white font-semibold px-8 py-4 rounded-xl transition-colors border border-slate-700 flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-5 h-5 text-cyan-300" aria-hidden="true" /> Watch the videos
              </Link>
            </div>

            {/* PROGRESS SUMMARY */}
            {completedCount > 0 && (
              <div className="mt-12 bg-slate-900/50 border border-slate-800 rounded-xl p-6 max-w-2xl mx-auto text-left flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <h3 className="text-white font-bold mb-1">Your Progress</h3>
                  <p className="text-sm text-slate-400">You've completed {completedCount} of {totalLessons} lessons.</p>
                </div>
                <div className="w-full md:w-32">
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>{Math.round((completedCount / totalLessons) * 100)}%</span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: `${(completedCount / totalLessons) * 100}%` }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <section className="border-b border-slate-800 px-6 py-10" aria-labelledby="latest-lesson-heading">
          <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-500/30 bg-cyan-950/15 p-7 md:p-9">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Latest lesson — NTA Point of View</p>
            <h2 id="latest-lesson-heading" className="mt-3 text-3xl font-black leading-tight text-white">{latestLesson.title}</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">{latestLesson.description}</p>
            <Link to={latestLessonPath} className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-500">
              Read the lesson <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-900/30 px-6 py-12" aria-labelledby="explore-library-heading">
          <div className="mx-auto max-w-6xl">
            <div className="text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Explore the Knowledge Library</p>
              <h2 id="explore-library-heading" className="mt-3 text-3xl font-black text-white md:text-4xl">Find the lesson you need in the way that makes sense to you.</h2>
              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-400">Start with a practical question, follow a guided learning path, or search the complete catalog of {totalLessons} lessons.</p>
            </div>

            <div className="mt-8 grid gap-5 md:grid-cols-3">
              <Link to="/knowledge/questions" className="group rounded-2xl border border-slate-700 bg-slate-950/70 p-6 transition hover:border-cyan-400/60">
                <p className="text-sm font-bold uppercase tracking-wider text-cyan-300">Start with a question</p>
                <h3 className="mt-3 text-xl font-bold text-white">I need an answer now.</h3>
                <p className="mt-3 leading-7 text-slate-400">Begin with the business question in front of you, then follow the related NTA teaching when you want to go deeper.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-cyan-300 group-hover:text-white">Find an answer <ArrowRight className="h-4 w-4" /></span>
              </Link>

              <a href="#collections" className="group rounded-2xl border border-slate-700 bg-slate-950/70 p-6 transition hover:border-blue-400/60">
                <p className="text-sm font-bold uppercase tracking-wider text-blue-300">Follow a learning path</p>
                <h3 className="mt-3 text-xl font-bold text-white">Teach me the whole idea.</h3>
                <p className="mt-3 leading-7 text-slate-400">Move through one of the connected collections in sequence when you want the ideas to build on each other.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-blue-300 group-hover:text-white">View learning paths <ArrowRight className="h-4 w-4" /></span>
              </a>

              <Link to="/knowledge/all" className="group rounded-2xl border border-slate-700 bg-slate-950/70 p-6 transition hover:border-indigo-400/60">
                <p className="text-sm font-bold uppercase tracking-wider text-indigo-300">Browse all {totalLessons} lessons</p>
                <h3 className="mt-3 text-xl font-bold text-white">Show me everything.</h3>
                <p className="mt-3 leading-7 text-slate-400">Search every lesson, filter by topic or level, and find something you remember without having to know which collection it belongs to.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-bold text-indigo-300 group-hover:text-white">Open the catalog <ArrowRight className="h-4 w-4" /></span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-900/55 px-6 py-16" aria-labelledby="authority-system-knowledge-heading">
          <div className="mx-auto max-w-6xl">
            <div className="max-w-4xl">
              <p className="text-sm font-bold uppercase tracking-[0.2em] text-blue-300">The knowledge center of the NTA Authority System</p>
              <h2 id="authority-system-knowledge-heading" className="mt-3 text-3xl font-black text-white md:text-4xl">Capture it once. Connect it. Keep improving it.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">
                Useful authority grows when the same approved idea can support a lesson, answer a customer question, guide a conversation, strengthen AI Search Visibility, inform the Digital Growth Office, and help someone make a better decision. The Knowledge Library is where those ideas stay organized and connected to their source.
              </p>
            </div>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              <Link to="/knowledge/questions" className="rounded-2xl border border-slate-700 bg-slate-950/70 p-6 transition hover:border-blue-400/50">
                <h3 className="text-xl font-bold text-white">Questions</h3>
                <p className="mt-3 leading-7 text-slate-400">Start with the question a business owner is actually asking and connect the short answer to deeper NTA teaching.</p>
              </Link>
              <Link to="/practical-ai-for-small-business" className="rounded-2xl border border-slate-700 bg-slate-950/70 p-6 transition hover:border-indigo-400/50">
                <h3 className="text-xl font-bold text-white">Practical AI</h3>
                <p className="mt-3 leading-7 text-slate-400">Turn approved knowledge into plainspoken guidance about where AI helps and where human judgment remains essential.</p>
              </Link>
              <Link to="/ai-seo" className="rounded-2xl border border-slate-700 bg-slate-950/70 p-6 transition hover:border-emerald-400/50">
                <h3 className="text-xl font-bold text-white">AI Search Visibility</h3>
                <p className="mt-3 leading-7 text-slate-400">Give search and AI systems clear, trustworthy source material they can understand, retrieve, and connect.</p>
              </Link>
              <Link to="/operating-system" className="rounded-2xl border border-slate-700 bg-slate-950/70 p-6 transition hover:border-cyan-400/50">
                <h3 className="text-xl font-bold text-white">Digital Growth Office</h3>
                <p className="mt-3 leading-7 text-slate-400">Carry useful knowledge into approved work, tracking, results, retained evidence, and the next improvement.</p>
              </Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link to="/growth-guide" className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-500">Ask Your Digital Growth Guide™ <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/knowledge/questions" className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-5 py-3 font-bold text-white hover:border-blue-300">Start with a business question</Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-900/35 px-6 py-10" aria-labelledby="new-ai-search-lessons-heading">
          <div className="mx-auto max-w-6xl">
            <div className="mb-7 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">New in the Knowledge Library · AI Search & GEO</p>
              <h2 id="new-ai-search-lessons-heading" className="mt-3 text-3xl font-black text-white md:text-4xl">Two new lessons from what I learned working on AI search</h2>
              <p className="mx-auto mt-4 max-w-3xl text-lg leading-8 text-slate-300">Search is changing, and so is the way we have to think about SEO. These two connected lessons explain what GEO is and why simply asking AI to “SEO my website” was not enough.</p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <Link to="/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search" className="group rounded-3xl border border-cyan-500/35 bg-cyan-950/15 p-7 transition-colors hover:border-cyan-300">
                <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">Start here · Lesson 1</p>
                <h3 className="mt-3 text-2xl font-black text-white">What Is GEO? Getting Your Business Ready for AI Search</h3>
                <p className="mt-4 leading-7 text-slate-300">A plainspoken look at Generative Engine Optimization, why SEO still matters, and what it takes for AI systems to understand a business well enough to use its information.</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-cyan-200 group-hover:text-white">Read the GEO lesson <ArrowRight className="h-4 w-4" /></span>
              </Link>
              <Link to="/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough" className="group rounded-3xl border border-blue-500/35 bg-blue-950/15 p-7 transition-colors hover:border-blue-300">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-300">Then continue · Lesson 2</p>
                <h3 className="mt-3 text-2xl font-black text-white">I Asked AI to SEO My Website. Why Wasn’t That Enough?</h3>
                <p className="mt-4 leading-7 text-slate-300">What repeated SEO work taught me about better questions, technical understanding, verification, and why AI access does not replace human judgment.</p>
                <span className="mt-6 inline-flex items-center gap-2 font-bold text-blue-200 group-hover:text-white">Read the second lesson <ArrowRight className="h-4 w-4" /></span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 px-6 py-10" aria-labelledby="ai-seo-show-heading">
          <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-500/25 bg-cyan-950/15 p-7 md:p-9">
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">The Growth Show is ready · NTA Point of View</p>
            <h2 id="ai-seo-show-heading" className="mt-3 text-3xl font-black text-white">I Asked AI to SEO My Website. Why Wasn’t That Enough?</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">Rick and the Free AI Guy talk through better questions, human judgment, and checking whether AI-assisted work actually did what we expected.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough" className="inline-flex min-h-12 items-center rounded-xl bg-cyan-300 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-200">Read the lesson</Link>
              <Link to="/growth-show/i-asked-ai-to-seo-my-website-why-wasnt-that-enough#watch" className="inline-flex min-h-12 items-center rounded-xl border border-slate-600 px-5 py-3 font-bold text-white hover:border-cyan-300">Watch Episode 14</Link>
              <Link to="/journal/issue-14-i-asked-ai-to-seo-my-website-why-wasnt-that-enough" className="inline-flex min-h-12 items-center rounded-xl border border-slate-600 px-5 py-3 font-bold text-white hover:border-cyan-300">Read Journal Issue 14</Link>
              <span className="inline-flex min-h-12 items-center rounded-xl border border-slate-600 px-5 py-3 text-sm text-slate-300">Listen · audio being prepared</span>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 px-6 py-10" aria-labelledby="ideas-to-work-heading">
          <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-500/25 bg-cyan-950/15 p-7 md:p-9">
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">Previous lesson · NTA Point of View</p>
            <h2 id="ideas-to-work-heading" className="mt-3 text-3xl font-black text-white">From Ideas to Finished Work</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">What helps a useful conversation become finished work? Rick shares what he is learning about clear tasks, approvals, visible progress, and checking the result.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/knowledge/ai-foundations/from-ideas-to-finished-work" className="inline-flex min-h-12 items-center rounded-xl bg-cyan-300 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-200">Read the lesson</Link>
              <Link to="/journal/issue-13-from-ideas-to-finished-work" className="inline-flex min-h-12 items-center rounded-xl border border-slate-600 px-5 py-3 font-bold text-white hover:border-cyan-300">Read Journal Issue 13</Link>
              <Link to="/growth-show/from-ideas-to-finished-work#watch" className="inline-flex min-h-12 items-center rounded-xl border border-slate-600 px-5 py-3 font-bold text-white hover:border-cyan-300">Watch Episode 13</Link>
              <Link to="/growth-show/from-ideas-to-finished-work#listen" className="inline-flex min-h-12 items-center rounded-xl border border-cyan-500/60 px-5 py-3 font-bold text-cyan-200 hover:bg-cyan-950/40">Listen to Episode 13</Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 px-6 py-10" aria-labelledby="previous-week-lesson-heading">
          <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-500/25 bg-cyan-950/15 p-7 md:p-9">
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">Previous lesson · NTA Point of View</p>
            <h2 id="previous-week-lesson-heading" className="mt-3 text-3xl font-black text-white">Representation or Deception? Using AI Without Misleading People</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">Explore how businesses can use AI to represent real ideas without misleading customers, and why truth, clarity, and human review matter.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/knowledge/truth-about-business-growth/representation-or-deception-using-ai-without-misleading-people" className="rounded-xl bg-cyan-300 px-5 py-3 font-bold text-slate-950 hover:bg-cyan-200">Read the lesson</Link>
              <Link to="/journal/issue-12-representation-or-deception" className="rounded-xl border border-slate-600 px-5 py-3 font-bold text-white hover:border-cyan-300">Read Journal Issue 12</Link>
              <Link to="/growth-show/representation-or-deception" className="rounded-xl border border-slate-600 px-5 py-3 font-bold text-white hover:border-cyan-300">Watch Episode 12</Link>
              <Link to="/growth-show/representation-or-deception#listen" className="rounded-xl border border-cyan-500/60 px-5 py-3 font-bold text-cyan-200 hover:bg-cyan-950/40">Listen to Episode 12</Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 px-6 py-10" aria-labelledby="ai-confusion-lesson-heading">
          <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-500/25 bg-cyan-950/15 p-7 md:p-9">
            <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">Clear up AI confusion · NTA Point of View</p>
            <h2 id="ai-confusion-lesson-heading" className="mt-3 text-3xl font-black text-white">Is Using AI Cheating?</h2>
            <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">A contractor, a doctor, and an everyday example help explain useful assistance, honesty, and human judgment. Follow the research, compare the evidence, and explore the connections for yourself.</p>
            <div className="mt-6 flex flex-wrap gap-4">
              <Link to="/knowledge/ai-foundations/is-using-ai-cheating" className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-500">Read the lesson <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
              <Link to="/knowledge/ai-foundations/is-using-ai-cheating#lesson-sources" className="inline-flex min-h-12 items-center rounded-xl border border-slate-500 px-5 py-3 font-bold text-cyan-200 hover:border-cyan-300">Explore the sources</Link>
              <span className="inline-flex min-h-12 items-center rounded-xl border border-slate-700 px-5 py-3 text-sm text-slate-400" aria-label="Watch and Listen recordings not yet available for this lesson">Watch / Listen · recording pending</span>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-950 px-6 py-10" aria-labelledby="new-lesson-heading">
          <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-500/25 bg-cyan-950/15 p-7 md:flex md:items-center md:justify-between md:gap-10 md:p-9">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">New lesson · AI Foundations</p>
              <h2 id="new-lesson-heading" className="mt-3 text-2xl font-bold text-white md:text-3xl">How Do You Put AI to Work in a Real Business?</h2>
              <p className="mt-3 leading-7 text-slate-300">Rick shares how years of business questions and nearly two years of working with AI led to the NTA AI team: giving different capabilities useful jobs around real work, with people checking the result.</p>
              <Link to="/knowledge/questions#how-do-you-put-ai-to-work-in-a-real-business" className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan-300 hover:text-white">
                Explore questions from this lesson <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap gap-3 md:mt-0">
              <Link to="/knowledge/ai-foundations/how-do-you-put-ai-to-work-in-a-real-business" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-500">Read the lesson</Link>
              <Link to="/learning-center/videos/rbqIiynd1zo" className="inline-flex min-h-12 items-center rounded-xl border border-slate-500 px-5 py-3 font-bold text-white hover:border-cyan-300">Watch</Link>
              <Link to="/knowledge/ai-foundations/how-do-you-put-ai-to-work-in-a-real-business#listen" className="inline-flex min-h-12 items-center rounded-xl border border-cyan-500 px-5 py-3 font-bold text-cyan-200 hover:border-cyan-300">Listen</Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 px-6 py-10" aria-labelledby="advertising-lesson-heading">
          <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-500/25 bg-cyan-950/15 p-7 md:p-9">
            <p className="text-xs font-bold uppercase tracking-widest text-cyan-300">New lesson · NTA Point of View</p>
            <h2 id="advertising-lesson-heading" className="mt-3 text-2xl font-bold text-white md:text-3xl">Business Owners Are Tired of Being Sold</h2>
            <p className="mt-3 leading-7 text-slate-300">A better way to buy advertising starts with understanding the purpose, the fit, the full commitment, and what happens after someone responds.</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link to="/knowledge/truth-about-business-growth/business-owners-are-tired-of-being-sold" className="inline-flex min-h-12 items-center rounded-xl bg-blue-600 px-5 py-3 font-bold text-white hover:bg-blue-500">Read the lesson</Link>
              <Link to="/knowledge/truth-about-business-growth/business-owners-are-tired-of-being-sold#watch" className="inline-flex min-h-12 items-center rounded-xl border border-slate-500 px-5 py-3 font-bold text-white hover:border-cyan-300">Watch</Link>
              <Link to="/knowledge/truth-about-business-growth/business-owners-are-tired-of-being-sold#listen" className="inline-flex min-h-12 items-center rounded-xl border border-cyan-500 px-5 py-3 font-bold text-cyan-200 hover:border-cyan-300">Listen</Link>
            </div>
          </div>
        </section>

        {/* FEATURED SERIES */}
        <section className="border-b border-slate-800 bg-slate-900/50 px-6 py-14" aria-labelledby="featured-series-heading">
          <div className="mx-auto max-w-6xl rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-950/50 via-slate-900 to-slate-950 p-7 shadow-xl shadow-blue-950/10 md:p-10">
            <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
              <div>
                <p className="mb-3 text-xs font-bold uppercase tracking-widest text-blue-300">Featured Series · NTA Point of View</p>
                <h2 id="featured-series-heading" className="mb-5 text-3xl font-black leading-tight text-white md:text-4xl">What a Lifetime in Business Taught Me</h2>
                <p className="mb-5 leading-7 text-slate-300">Lessons from Rick Hesse about watching people, trying businesses, connecting the pieces, working with AI, and continuing the conversation as useful work takes shape.</p>
                <p className="mb-7 text-sm font-semibold leading-6 text-blue-200">People · Experience · Connections · AI · Listening · Feedback</p>
                <Link to="/knowledge/what-a-lifetime-in-business-taught-me" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white transition-colors hover:bg-blue-500 sm:w-auto">
                  Explore the full series <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div>
                <p className="mb-4 text-sm font-bold text-slate-200">Read the lessons in order</p>
                <ol className="grid gap-2 sm:grid-cols-2">
                  {collectionsOrder.find(item => item.slug === 'what-a-lifetime-in-business-taught-me')?.lessons.map((lesson, index) => (
                    <li key={lesson.slug}>
                      <Link to={`/knowledge/what-a-lifetime-in-business-taught-me/${lesson.slug}`} className="flex h-full gap-3 rounded-xl border border-slate-700/70 bg-slate-950/60 p-4 text-sm font-semibold leading-5 text-slate-200 transition-colors hover:border-blue-400/70 hover:text-white">
                        <span className="shrink-0 text-blue-300">{index + 1}.</span>
                        <span>{lesson.title}</span>
                      </Link>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800 bg-slate-900/35 px-6 py-10">
          <div className="max-w-5xl mx-auto rounded-3xl border border-blue-500/20 bg-gradient-to-r from-blue-950/45 to-slate-900 px-7 py-8 md:flex md:items-center md:justify-between md:gap-10">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-300 mb-3">Question-first starting point</p>
              <h2 className="text-2xl font-black text-white mb-3">Start with the question in front of you.</h2>
              <p className="leading-7 text-slate-300">Get a plainspoken answer to the business questions owners ask about AI, marketing, trust, websites, and local visibility—then follow the NTA teaching that explains the why behind it.</p>
            </div>
            <Link
              to="/knowledge/questions"
              className="mt-6 inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-bold text-white transition-colors hover:bg-blue-500 md:mt-0"
            >
              Browse practical questions <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <ReadWatchLearning />

        {/* WHERE SHOULD I BEGIN */}
        <section className="py-20 px-6 bg-slate-950">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-black text-white mb-3 text-center">Where Should I Begin?</h2>
            <p className="text-slate-400 text-center max-w-2xl mx-auto mb-10">Choose a collection or learning path when you want to follow an idea from beginning to end. Choose a practical question when you need one useful answer now.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  q: "If you want Rick’s NTA Point of View:",
                  a: "Read What a Lifetime in Business Taught Me.",
                  link: "/knowledge/what-a-lifetime-in-business-taught-me",
                  icon: <BookMarked className="w-5 h-5 text-blue-400" />
                },
                { 
                  q: "If you want to understand NTA:", 
                  a: "Begin with Business Foundations.", 
                  link: "/knowledge/business-foundations",
                  icon: <Target className="w-5 h-5 text-indigo-400" />
                },
                { 
                  q: "If you need more consistent growth:", 
                  a: "Begin with The Truth About Business Growth.", 
                  link: "/knowledge/truth-about-business-growth",
                  icon: <Lightbulb className="w-5 h-5 text-amber-400" />
                },
                { 
                  q: "If customers are not choosing you:", 
                  a: "Begin with How Customers Decide Who to Trust.", 
                  link: "/knowledge/how-customers-decide-who-to-trust",
                  icon: <Users className="w-5 h-5 text-green-400" />
                },
                { 
                  q: "If you want better customer relationships:", 
                  a: "Begin with How Businesses Turn Trust Into Lasting Relationships.", 
                  link: "/knowledge/how-businesses-turn-trust-into-lasting-relationships",
                  icon: <CheckCircle className="w-5 h-5 text-rose-400" />
                },
                { 
                  q: "If too much knowledge depends on you:", 
                  a: "Begin with Turning What a Business Knows Into an Asset.", 
                  link: "/knowledge/turning-what-a-business-knows-into-an-asset",
                  icon: <BookOpen className="w-5 h-5 text-sky-400" />
                },
                { 
                  q: "If you want to understand AI:", 
                  a: "Begin with AI Foundations.", 
                  link: "/knowledge/ai-foundations",
                  icon: <BrainCircuit className="w-5 h-5 text-purple-400" />
                },
                { 
                  q: "If you want to build a more capable small business with AI:",
                  a: "Begin with Building a Small Business With AI.",
                  link: "/knowledge/building-a-small-business-with-ai",
                  icon: <BrainCircuit className="w-5 h-5 text-cyan-400" />
                },
                { 
                  q: "If your business feels digitally disconnected:", 
                  a: "Begin with What Is Digital Trust? (Building a Business Customers Can Find and Understand).", 
                  link: "/knowledge/what-is-digital-trust",
                  icon: <Search className="w-5 h-5 text-blue-400" />
                }
              ].map((item, idx) => (
                <Link key={idx} to={item.link} className="group block p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-600 hover:bg-slate-800/80 transition-all flex flex-col h-full">
                  <div className="mb-4 bg-slate-950 w-10 h-10 rounded-lg flex items-center justify-center border border-slate-800">
                    {item.icon}
                  </div>
                  <h3 className="text-sm font-bold text-slate-400 mb-2 uppercase tracking-wide">{item.q}</h3>
                  <p className="text-lg font-semibold text-white group-hover:text-blue-400 transition-colors">{item.a}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* FLAGSHIP PERSPECTIVES BANNER */}
        <section className="py-12 px-6 border-y border-slate-800 bg-slate-900/30">
          <div className="max-w-5xl mx-auto flex flex-col gap-16">
            
            {/* Perspective 1 */}
            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="flex-1">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 block">
                  Featured NTA Perspective
                </span>
                <h2 className="text-3xl font-black text-white mb-4">
                  {flagshipArticleToolsVsSystem.title}
                </h2>
                <p className="text-slate-400 leading-relaxed mb-6">
                  Business owners are sold advertising campaigns, AI tools, lead-generation platforms, and automation every day. But access to another tool is not the same as having a system that makes it useful.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to={`/knowledge/articles/${flagshipArticleToolsVsSystem.slug}`} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl transition-colors text-center">
                    Read the Flagship Article
                  </Link>
                </div>
              </div>
              <div className="w-full md:w-1/3 flex-shrink-0 relative">
                <div className="aspect-square bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden flex items-center justify-center p-8 text-center relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent" />
                  <BrainCircuit className="w-16 h-16 text-indigo-500/50 mb-4 mx-auto" />
                  <p className="text-sm font-bold text-white relative z-10 italic">"A tool gives you a capability. A system gives that capability direction."</p>
                </div>
              </div>
            </div>

            {/* Perspective 2 */}
            <div className="flex flex-col md:flex-row-reverse gap-10 items-center">
              <div className="flex-1">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-wider mb-2 block">
                  Featured NTA Perspective
                </span>
                <h2 className="text-3xl font-black text-white mb-4">
                  {flagshipArticleDIYToDFY.title}
                </h2>
                <p className="text-slate-400 leading-relaxed mb-6">
                  {flagshipArticleDIYToDFY.primaryAudience}
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to={`/knowledge/articles/${flagshipArticleDIYToDFY.slug}`} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl transition-colors text-center">
                    Read the Flagship Article
                  </Link>
                </div>
              </div>
              <div className="w-full md:w-1/3 flex-shrink-0 relative">
                <div className="aspect-square bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden flex items-center justify-center p-8 text-center relative group">
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-600/20 to-transparent" />
                  <BrainCircuit className="w-16 h-16 text-indigo-500/50 mb-4 mx-auto" />
                  <p className="text-sm font-bold text-white relative z-10 italic">"{flagshipArticleDIYToDFY.primaryPrinciple}"</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* COLLECTIONS LIST */}
        <section id="collections" className="py-20 px-6 bg-slate-950">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-black text-white mb-4">Collections & Learning Paths</h2>
              <p className="text-slate-400">{collectionsOrder.length} connected collections. {totalLessons} lessons. Follow a complete path or enter where the question matters to you.</p>
            </div>

            <div className="space-y-6">
              {collectionsOrder.map((collection, idx) => {
                const collectionLessons = collection.lessons;
                const collCompleted = collectionLessons.filter(l => completedLessons.includes(l.id)).length;
                const lessonCount = collectionLessons.length;
                const isComplete = collCompleted === lessonCount;
                
                return (
                  <React.Fragment key={collection.id}>
                  <div className="relative group">
                    {/* Connecting line */}
                    {(idx < collectionsOrder.length - 1 || collection.id === 6) && (
                      <div className="absolute left-6 top-20 bottom-[-24px] w-0.5 bg-slate-800 group-hover:bg-slate-700 transition-colors z-0 hidden sm:block" />
                    )}

                    <div className="relative z-10 bg-slate-900 border border-slate-800 hover:border-blue-500/50 transition-all rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 sm:gap-8 items-start">
                      {/* Number circle */}
                      <div className={`w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center font-black text-lg border-2 ${isComplete ? 'bg-blue-600 border-blue-500 text-white' : collCompleted > 0 ? 'bg-slate-800 border-blue-500 text-blue-400' : 'bg-slate-900 border-slate-700 text-slate-500'}`}>
                        {idx + 1}
                      </div>

                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                            {collection.title}
                          </h3>
                          {collection.slug === 'what-a-lifetime-in-business-taught-me' && (
                            <span className="bg-blue-500/10 text-blue-300 border border-blue-500/20 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">NTA Point of View Collection</span>
                          )}
                          {collection.slug === 'building-a-small-business-with-ai' && (
                            <span className="bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">
                              New lesson series
                            </span>
                          )}
                          {isComplete && (
                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                              <CheckCircle className="w-3 h-3" /> Completed
                            </span>
                          )}
                        </div>
                        
                        <p className="text-slate-400 leading-relaxed mb-6">
                          {collection.description}
                        </p>

                        {/* Progress and actions */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800/50 pt-6">
                          <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
                            <span>{lessonCount} lessons</span>
                            <span>•</span>
                            <span>~1 hour total</span>
                            <span>•</span>
                            <span className={collCompleted > 0 ? 'text-blue-400' : ''}>{collCompleted}/{lessonCount} finished</span>
                          </div>

                          <Link 
                            to={`/knowledge/${collection.slug}`}
                            className={`px-6 py-2.5 rounded-lg font-bold text-sm text-center transition-all ${
                              isComplete 
                                ? 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700' 
                                : collCompleted > 0 
                                  ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/20' 
                                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20'
                            }`}
                          >
                            {isComplete ? 'Review Collection' : collCompleted > 0 ? 'Continue' : 'Start'}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* INJECT: AI, Humanity & Responsibility Collection after AI Foundations */}
                  {collection.id === 6 && (
                    <div className="relative group mt-6">
                      <div className="absolute left-6 top-20 bottom-[-24px] w-0.5 bg-slate-800 group-hover:bg-slate-700 transition-colors z-0 hidden sm:block" />

                      <div className="relative z-10 bg-slate-900 border border-indigo-500/30 hover:border-indigo-500/60 transition-all rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row gap-6 sm:gap-8 items-start shadow-lg shadow-indigo-900/5">
                        <div className="w-12 h-12 flex-shrink-0 rounded-full flex items-center justify-center border-2 bg-indigo-900/40 border-indigo-500/50 text-indigo-400">
                          <BrainCircuit className="w-5 h-5" />
                        </div>

                        <div className="flex-1">
                          <div className="flex flex-wrap items-center gap-3 mb-2">
                            <h3 className="text-2xl font-bold text-white group-hover:text-indigo-400 transition-colors">
                              AI, Humanity & Responsibility
                            </h3>
                            <span className="bg-indigo-900/40 text-indigo-300 border border-indigo-700/50 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider flex items-center gap-1">
                              Deeper Exploration
                            </span>
                          </div>
                          
                          <p className="text-slate-400 leading-relaxed mb-6">
                            Explore what artificial intelligence reveals about human nature, knowledge, wisdom, power, faith, and personal responsibility.
                          </p>

                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800/50 pt-6">
                            <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
                              <span>Featured Perspective</span>
                            </div>

                            <Link 
                              to="/knowledge/ai-humanity"
                              className="px-6 py-2.5 rounded-lg font-bold text-sm text-center transition-all bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20"
                            >
                              Begin Exploring
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>
        </section>
        
        {/* RESET PROGRESS */}
        {completedCount > 0 && (
          <section className="py-12 border-t border-slate-800 text-center">
            <button 
              onClick={handleReset}
              className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
            >
              Reset All Progress
            </button>
          </section>
        )}
        <QuestionDiscovery page="/knowledge" />
      </main>

      <SiteFooter />
    </div>
  );
}
