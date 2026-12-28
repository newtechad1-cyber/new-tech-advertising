import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, ChevronRight, PlayCircle } from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import { getCollectionBySlug } from '@/data/masterCurriculum';
import { getJourneyMemory } from '@/lib/journeyMemory';
import { lesson22 as personBehindAiLesson } from '@/data/aiFoundationsLesson22';
import { lesson23 as didTheWorkLesson } from '@/data/aiFoundationsLesson23';
import { lesson24 as wrongPageLesson } from '@/data/aiFoundationsLesson24';
import { lesson25 as wrongCityLesson } from '@/data/aiFoundationsLesson25';

const personBehindAiPath = '/knowledge/ai-foundations/' + personBehindAiLesson.slug;
const didTheWorkPath = '/knowledge/ai-foundations/' + didTheWorkLesson.slug;
const wrongPagePath = '/knowledge/ai-foundations/' + wrongPageLesson.slug;
const wrongCityPath = '/knowledge/ai-foundations/' + wrongCityLesson.slug;

const learningSections = {
  0: {
    title: 'Understand AI',
    description: 'Remove the fear, hype, and confusion before choosing tools.'
  },
  3: {
    title: 'Learn to Collaborate',
    description: 'Use context, conversation, reflection, and human judgment.'
  },
  7: {
    title: 'Build Something Useful',
    description: 'Turn experience and approved understanding into practical systems.'
  }
};

const aiFoundationsLessons = getCollectionBySlug('ai-foundations')?.lessons || [];

export default function AIFoundationsCollection() {
  const [completedLessons, setCompletedLessons] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
    
    const memory = getJourneyMemory();
    const progress = memory.learningProgress || {};
    
    const completed = aiFoundationsLessons
      .filter(lesson => progress[`ai-foundations:${lesson.slug}`])
      .map(lesson => lesson.id);
      
    setCompletedLessons(completed);
  }, []);

  const totalLessons = aiFoundationsLessons.length;
  const progressPercent = Math.round((completedLessons.length / totalLessons) * 100) || 0;
  
  const isAllComplete = completedLessons.length === totalLessons && totalLessons > 0;
  const firstIncompleteLesson = aiFoundationsLessons.find(l => !completedLessons.includes(l.id)) || aiFoundationsLessons[0];
  const primaryButtonText = isAllComplete ? "Review Collection" : completedLessons.length > 0 ? "Continue Journey" : "Start Journey";
  const primaryButtonLink = firstIncompleteLesson ? `/knowledge/ai-foundations/${firstIncompleteLesson.slug}` : "#";

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200">
      <SEOHead 
        title="Learning to Work With AI | NTA Knowledge Library"
        description="A practical learning path built from real experience: conversation, context, correction, human judgment, and using AI without giving up control."
        learningData={{
          name: 'Learning to Work With AI',
          description: 'A practical learning path for small-business owners built around context, conversation, correction, human judgment, and using AI without giving up control.',
          educationalLevel: 'Beginner',
          learningResourceType: 'Learning collection'
        }}
        collectionData={{
          name: 'Learning to Work With AI',
          description: 'NTA AI Foundations lessons for small-business owners learning to use AI practically and responsibly.',
          numberOfItems: aiFoundationsLessons.length,
          hasPart: aiFoundationsLessons.map((lesson) => ({ name: lesson.title, url: `/knowledge/ai-foundations/${lesson.slug}` }))
        }}
      />
      <MarketingNav />
      
      <section className="pt-32 pb-16 px-6 border-b border-slate-800 bg-slate-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-slate-400 mb-8 overflow-x-auto whitespace-nowrap">
            <Link to="/learning-center" className="hover:text-white transition-colors">Knowledge Library</Link>
            <ChevronRight className="w-4 h-4 text-slate-600" />
            <span className="text-slate-300">Learning to Work With AI</span>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold tracking-wide uppercase mb-6">
            <BookOpen className="w-4 h-4" /> Collection
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight">
            Learning to Work With AI
          </h1>
          <h2 className="text-2xl font-bold text-white mb-4">How should a small-business owner learn to work with AI?</h2>
          <p className="speakable text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-4">
            Start with work you already understand. Give AI enough business context to be useful, treat the first response as a starting point, correct what it misses, verify what matters, and keep a person responsible for the result.
          </p>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-10">
            This collection teaches context, conversation, correction, human judgment, and practical use without asking you to surrender control.
          </p>
          
          <div className="max-w-md mx-auto bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl">
            <div className="flex justify-between items-end mb-3">
              <div className="text-left">
                <span className="block text-slate-400 text-sm font-medium mb-1">Your Progress</span>
                <span className="text-white font-bold text-lg">{completedLessons.length} of {totalLessons} Lessons</span>
              </div>
              <div className="text-blue-400 font-bold text-xl">{progressPercent}%</div>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-1000"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <div className="mt-6">
              <Link 
                to={primaryButtonLink}
                className="block w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-colors text-center"
              >
                {primaryButtonText}
              </Link>
            </div>
          </div>
          <Link to={wrongCityPath} className="mx-auto mt-8 block max-w-3xl rounded-2xl border border-cyan-500/40 bg-cyan-950/20 p-6 text-left hover:border-cyan-300">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">Latest lesson — Your place on the map</span>
            <span className="mt-3 block text-xl font-bold text-white">{wrongCityLesson.title}</span>
            <span className="mt-3 block leading-7 text-slate-300">{wrongCityLesson.description}</span>
            <span className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan-200">Read the lesson <ChevronRight className="h-4 w-4" aria-hidden="true" /></span>
          </Link>
          <Link to={wrongPagePath} className="mx-auto mt-4 block max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 p-6 text-left hover:border-cyan-300">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">Previous lesson — When Google gets it wrong</span>
            <span className="mt-3 block text-xl font-bold text-white">{wrongPageLesson.title}</span>
            <span className="mt-3 block leading-7 text-slate-300">{wrongPageLesson.description}</span>
            <span className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan-200">Read the lesson <ChevronRight className="h-4 w-4" aria-hidden="true" /></span>
          </Link>
          <Link to={didTheWorkPath} className="mx-auto mt-4 block max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 p-6 text-left hover:border-cyan-300">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">Previous lesson — Getting found</span>
            <span className="mt-3 block text-xl font-bold text-white">{didTheWorkLesson.title}</span>
            <span className="mt-3 block leading-7 text-slate-300">{didTheWorkLesson.description}</span>
            <span className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan-200">Read the lesson <ChevronRight className="h-4 w-4" aria-hidden="true" /></span>
          </Link>
          <Link to={personBehindAiPath} className="mx-auto mt-4 block max-w-3xl rounded-2xl border border-slate-700 bg-slate-900 p-6 text-left hover:border-cyan-300">
            <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">Previous lesson — Experience and judgment</span>
            <span className="mt-3 block text-xl font-bold text-white">{personBehindAiLesson.title}</span>
            <span className="mt-3 block leading-7 text-slate-300">{personBehindAiLesson.description}</span>
            <span className="mt-4 inline-flex items-center gap-2 font-semibold text-cyan-200">Read the lesson <ChevronRight className="h-4 w-4" aria-hidden="true" /></span>
          </Link>
          <div className="mx-auto mt-8 grid max-w-3xl gap-4 md:grid-cols-2">
            <Link to="/knowledge/ai-foundations/what-is-geo-getting-your-business-ready-for-ai-search" className="rounded-2xl border border-cyan-500/40 bg-cyan-950/20 p-5 text-left hover:border-cyan-300">
              <span className="text-xs font-bold uppercase tracking-widest text-cyan-300">Newest · AI Search</span>
              <span className="mt-2 block font-bold text-white">What Is GEO? Getting Your Business Ready for AI Search</span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-cyan-200">Read lesson <ChevronRight className="h-4 w-4" /></span>
            </Link>
            <Link to="/knowledge/ai-foundations/i-asked-ai-to-seo-my-website-why-wasnt-that-enough" className="rounded-2xl border border-blue-500/40 bg-blue-950/20 p-5 text-left hover:border-blue-300">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-300">Newest · AI & Judgment</span>
              <span className="mt-2 block font-bold text-white">I Asked AI to SEO My Website. Why Wasn’t That Enough?</span>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-200">Read lesson <ChevronRight className="h-4 w-4" /></span>
            </Link>
          </div>

          <Link to="/knowledge/ai-foundations/from-ideas-to-finished-work" className="mx-auto mt-7 flex max-w-2xl items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-5 font-semibold text-cyan-200 hover:border-cyan-300 hover:text-white">
            New lesson: From Ideas to Finished Work <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link to="/knowledge/ai-foundations/is-using-ai-cheating" className="mx-auto mt-7 flex max-w-2xl items-center justify-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-950/20 p-5 font-semibold text-cyan-200 hover:border-cyan-300 hover:text-white">
            New lesson: Is Using AI Cheating? — examples, evidence, and sources <ChevronRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </Link>
          <Link to="/knowledge/ai-foundations/how-do-you-put-ai-to-work-in-a-real-business" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 underline underline-offset-4 transition-colors hover:text-white">
            New lesson: How Do You Put AI to Work in a Real Business? <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
            <PlayCircle className="text-blue-500 w-6 h-6" /> Collection Lessons
          </h2>
          
          <div className="space-y-4">
            {aiFoundationsLessons.map((lesson, index) => {
              const isCompleted = completedLessons.includes(lesson.id);
              const isNext = !isCompleted && (index === 0 || completedLessons.includes(aiFoundationsLessons[index - 1].id));
              const section = learningSections[index];

              return (
                <React.Fragment key={lesson.id}>
                  {section && (
                    <div className={index === 0 ? 'pb-2' : 'pt-10 pb-2'}>
                      <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-2">Part {Object.keys(learningSections).indexOf(String(index)) + 1}</p>
                      <h3 className="text-2xl font-bold text-white mb-2">{section.title}</h3>
                      <p className="text-slate-400">{section.description}</p>
                    </div>
                  )}
                  <Link 
                    to={`/knowledge/ai-foundations/${lesson.slug}`}
                    className={`block p-6 rounded-2xl border transition-all duration-300 ${
                      isNext 
                        ? 'bg-blue-900/10 border-blue-500/30 hover:border-blue-500/60 shadow-[0_0_20px_rgba(59,130,246,0.05)]' 
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700 hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="flex items-start gap-6">
                      <div className="flex-shrink-0 mt-1">
                        {isCompleted ? (
                          <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                        ) : (
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 font-bold text-sm ${
                            isNext ? 'border-blue-500 text-blue-400 bg-blue-500/10' : 'border-slate-700 text-slate-500'
                          }`}>
                            {index + 1}
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h3 className="text-xl font-bold text-white">{lesson.title}</h3>
                          <span className="text-xs font-medium px-2.5 py-1 bg-slate-800 text-slate-300 rounded-md">
                            {lesson.readingTime}
                          </span>
                        </div>
                        <p className="text-slate-400 leading-relaxed line-clamp-2">
                          {lesson.description}
                        </p>
                      </div>
                      
                      <div className="hidden sm:flex flex-shrink-0 items-center justify-center w-10 h-10 rounded-full bg-slate-800 group-hover:bg-slate-700 transition-colors">
                        <ChevronRight className="w-5 h-5 text-slate-400" />
                      </div>
                    </div>
                  </Link>
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>
      
      <section className="py-20 px-6 border-t border-slate-800 bg-slate-900/30">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-white mb-8">
            Continue Exploring
          </h2>
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 blur-[80px] rounded-full pointer-events-none" />
            
            <div className="relative z-10 flex flex-col md:flex-row gap-8 items-start md:items-center">
              <div className="flex-1">
                <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest mb-3 block">
                  AI, Humanity & Responsibility
                </span>
                <h3 className="text-3xl font-black text-white mb-4">
                  AI Is a Mirror, Not a God
                </h3>
                <p className="text-slate-400 leading-relaxed mb-6">
                  AI is more than a business tool. Explore what it reveals about human behavior, knowledge, faith, power, discernment, and the choices we make.
                </p>
                <Link 
                  to="/knowledge/ai-humanity/ai-is-a-mirror-not-a-god"
                  className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-6 py-3 rounded-xl transition-colors shadow-lg shadow-indigo-600/20"
                >
                  Read the Featured Perspective
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
