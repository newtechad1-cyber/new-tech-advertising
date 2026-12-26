import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Layers3,
  MessageCircle,
  Route,
  SearchCheck,
  Users,
} from 'lucide-react';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import FirstConversation from '@/components/marketing/FirstConversation';
import { BOOKING_EXTERNAL_URL } from '@/components/config/bookingConfig';

const BOOKING_URL = BOOKING_EXTERNAL_URL;
const PHONE = '6414208816';
const PHONE_DISPLAY = '641-420-8816';

const EXPECTATIONS = [
  {
    icon: Compass,
    title: 'We understand the business first',
    text: 'We start with the owner and, with the owner’s permission, learn from the employees who know the customers, the work, and the places where time or opportunity is getting lost.',
  },
  {
    icon: Route,
    title: 'We build the right order of operations',
    text: 'You get a practical view of what deserves attention now, what can wait, and how the pieces support the larger business.',
  },
  {
    icon: Layers3,
    title: 'We connect the work',
    text: 'Website, visibility, content, lead follow-up, customer relationships, business knowledge, reporting, and practical AI can work as one system.',
  },
  {
    icon: Users,
    title: 'You stay informed and in control',
    text: 'Rick explains the reasoning, teaches as the work gets done, keeps the work understandable, and makes sure important decisions, scope, and costs are clear before paid work begins.',
  },
];

const JOURNEY = [
  {
    number: '01',
    title: 'Understand',
    text: 'Begin with the owner’s perspective: what is working, what feels harder than it should, and what the business needs next. With permission, we also learn from the people closest to the everyday work.',
    link: '/free-audit',
    linkLabel: 'Start with the Free Audit',
  },
  {
    number: '02',
    title: 'Involve',
    text: 'Make room for the knowledge already inside the business. The owner and team help surface the questions, priorities, and practical opportunities that matter, while NTA’s course and lessons make the useful ideas easier to understand.',
    link: '/knowledge',
    linkLabel: 'Explore the Knowledge Library',
  },
  {
    number: '03',
    title: 'Plan',
    text: 'Decide what deserves attention now, what can wait, and what one useful next step makes sense for the business. A Growth Roadmap is useful when deeper evidence and planning would help.',
    link: '/growth-roadmap-generator',
    linkLabel: 'Explore the Growth Roadmap',
  },
  {
    number: '04',
    title: 'Build',
    text: 'Strengthen the useful pieces in the right order—foundation, visibility, relationships, knowledge, systems, or practical AI support—without forcing the business into a package. Rick teaches as the work takes shape so the owner and team can see how it works.',
    link: '/operating-system',
    linkLabel: 'See the Digital Growth Office',
  },
  {
    number: '05',
    title: 'Improve',
    text: 'Keep learning from what is happening. Review what changed, adjust, and add the next useful piece only when the business is ready.',
    link: '/contact',
    linkLabel: 'Talk through the next step',
  },
];

const AREAS = [
  {
    icon: SearchCheck,
    title: 'Foundation and visibility',
    text: 'Websites, local search, content, accessibility, listings, and the information customers need to find and trust you.',
  },
  {
    icon: MessageCircle,
    title: 'Leads and relationships',
    text: 'Lead capture, sales conversations, follow-up, reviews, referrals, customer education, and retention.',
  },
  {
    icon: Layers3,
    title: 'Operations and knowledge',
    text: 'Processes, files, tasks, reporting, team responsibilities, scheduling, and a practical way for employees to contribute the knowledge already inside the business.',
  },
  {
    icon: Compass,
    title: 'Practical AI and automation',
    text: 'Useful assistance that supports the work you already do, without requiring unnecessary time learning every technology or system.',
  },
];

const FAQS = [
  {
    question: 'What does NTA do for a business?',
    answer: 'NTA helps business owners understand where growth is getting stuck, involve the people who actually do the work, and build the connected foundation, visibility, relationships, knowledge, content, and practical AI support the business is ready for.',
  },
  {
    question: 'What happens after I contact NTA?',
    answer: 'We begin by understanding the business and confirming what we heard. From there, we may recommend an immediate priority, a Growth Roadmap, or a deeper diagnostic when more evidence would help. We explain the scope and price before paid work begins.',
  },
  {
    question: 'Do I have to buy a package?',
    answer: 'No. NTA does not force every business into the same package. The work starts with the business need, the current stage, and the most useful next step.',
  },
  {
    question: 'What is the Digital Growth Office?',
    answer: 'The Digital Growth Office is the connected working environment where the strategy, website, content, customer information, tasks, reporting, knowledge, and practical AI support can work together.',
  },
];

function JourneyLink({ item }) {
  const className = 'inline-flex items-center gap-2 text-sm font-semibold text-blue-300 hover:text-blue-200 transition-colors';

  if (item.external) {
    return (
      <a href={item.link} target="_blank" rel="noopener noreferrer" className={className}>
        {item.linkLabel}
        <ArrowRight className="h-4 w-4" />
      </a>
    );
  }

  return (
    <Link to={item.link} className={className}>
      {item.linkLabel}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export default function WorkWithNTA() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SEOHead
        title="Work With New Tech Advertising | Digital Growth Office"
        description="Before NTA recommends tools or services, we learn how your business works. Understand the business, involve the people closest to the work, plan the next priority, build useful pieces, and improve over time."
        faqs={FAQS}
      />
      <MarketingNav />

      <main>
        <section className="relative overflow-hidden border-b border-slate-800/70 bg-gradient-to-br from-slate-950 via-blue-950/60 to-slate-950 px-6 pb-24 pt-24 md:pb-32 md:pt-32">
          <div className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-blue-600/15 blur-3xl" />
          <div className="pointer-events-none absolute -right-24 bottom-0 h-[30rem] w-[30rem] rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="relative mx-auto max-w-6xl">
            <div className="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr]">
              <div className="max-w-3xl">
                <p className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">
                  What happens when you work with NTA
                </p>
                <h1 className="mb-7 text-4xl font-black leading-tight tracking-tight md:text-6xl">
                  Before we build anything, we learn how your business works.
                </h1>
                <p className="mb-6 max-w-2xl text-xl leading-relaxed text-slate-200 md:text-2xl">
                  You built your business to help people, do good work, and grow. NTA helps you see what is working, what is getting in the way, and what deserves attention next.
                </p>
                <p className="max-w-2xl text-lg leading-relaxed text-slate-400">
                  Before we recommend a website, campaign, CRM, automation, or AI tool, we begin with the owner, the customers, the people closest to the work, and the real business question. Sometimes the next useful move is a lesson, a small improvement, or a piece we set up together so you can see how it works.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                  <Link
                    to="/free-audit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 text-base font-bold text-white shadow-[0_0_24px_rgba(37,99,235,0.3)] transition-colors hover:bg-blue-500"
                  >
                    Start with the Free Business Gap Audit
                    <ArrowRight className="h-5 w-5" />
                  </Link>
                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900/60 px-7 py-4 text-base font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800"
                  >
                    <Calendar className="h-5 w-5" />
                    Schedule a Discovery Meeting
                  </a>
                </div>

                <p className="mt-5 text-sm text-slate-500">
                  No pressure. No predetermined package. We start by understanding the business.
                </p>
              </div>

              <div className="rounded-3xl border border-blue-400/20 bg-slate-900/80 p-7 shadow-2xl shadow-blue-950/30 backdrop-blur-sm md:p-9">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-300">What you can expect</p>
                <h2 className="mt-4 text-3xl font-bold text-white">Clarity before activity.</h2>
                <p className="mt-5 text-base leading-relaxed text-slate-300">
                  Before we recommend a website, campaign, CRM, automation, or AI tool, we work to understand the owner, the customers, the business, and the actual obstacle to growth.
                </p>
                <ul className="mt-7 space-y-4">
                  {[
                    'A clear explanation of what we see',
                    'A practical order for the work',
                    'A connected place to manage the system',
                    'A human relationship with Rick and NTA',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-3 text-sm text-slate-200">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        <FirstConversation />

        <section className="border-b border-slate-800/70 bg-slate-900/60 px-6 py-16">
          <div className="mx-auto max-w-5xl rounded-3xl border border-blue-400/25 bg-slate-950/70 p-7 sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">How we work together</p>
            <h2 className="mt-3 text-3xl font-bold text-white">Both sides have a part.</h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-300">
              I&apos;ve been working with software since 1980 and running small businesses for over 45 years. Projects stall when agencies bury busy owners in homework — so here is what you can expect from me, and the simple part I ask from you.
            </p>
            <div className="mt-7 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
                <h3 className="text-xl font-bold text-white">My part (Rick / NTA)</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                  <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>Keep every ask plain-English — no jargon, no long homework lists.</span></li>
                  <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>Make it easy to reply: call, text <a href={`tel:${PHONE}`} className="font-semibold text-cyan-300 underline">{PHONE_DISPLAY}</a>, or send a quick voice note.</span></li>
                  <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>Show you a working draft early so you can react instead of guessing.</span></li>
                  <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" /><span>Agree on scope and price in writing before any paid work starts.</span></li>
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
                <h3 className="text-xl font-bold text-white">Your part</h3>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                  <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" /><span>Reply promptly when I ask a quick question so work does not stall.</span></li>
                  <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" /><span>Share real facts and photos from your business (a phone snapshot or voice note works).</span></li>
                  <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" /><span>Give honest feedback on drafts — tell me plainly what feels right or wrong.</span></li>
                  <li className="flex items-start gap-2.5"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" /><span>Grant account access safely when we invite you (never send passwords by form).</span></li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="working-brain" aria-labelledby="working-brain-heading" className="scroll-mt-24 border-b border-slate-800/70 bg-blue-950/20 px-6 py-16 md:py-20">
          <div className="mx-auto max-w-6xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">What we build together</p>
            <h2 id="working-brain-heading" className="mt-3 max-w-3xl text-3xl font-bold text-white md:text-5xl">A Working Brain Shaped Around Your Business.</h2>
            <div className="mt-8 grid gap-8 lg:grid-cols-[1.2fr_1fr]">
              <div className="space-y-5 text-lg leading-relaxed text-slate-200">
                <p>Every business has a way of thinking and working. Much of it lives in the owner's head: what customers need, how employees do their jobs, what has been tried, and what should happen next.</p>
                <p>I call the system we're building around that knowledge a Working Brain. We begin by understanding your business, then connect your knowledge, decisions, people, and tools so useful ideas have a path into completed work.</p>
                <p>A customer question might become a lesson, a website answer, a video, and a better follow-up conversation. Each piece should support the others. You should be able to see what we're working toward, what happens next, what it costs, and what was actually completed.</p>
                <p className="font-medium text-blue-200">That's what I'm building through New Tech Advertising's Digital Growth Office, with a Working Brain shaped around your business, AI doing useful jobs, and people guiding the decisions.</p>
                <Link to="/growth-system" className="inline-flex min-h-11 items-center gap-2 text-base font-semibold text-cyan-200 underline underline-offset-4 hover:text-white">See how the pieces work together <ArrowRight className="h-4 w-4 shrink-0" /></Link>
              </div>
              <aside className="self-start rounded-2xl border border-blue-400/30 bg-slate-950/80 p-6 md:p-8">
                <p className="text-sm font-semibold uppercase tracking-wide text-cyan-300">An example of how we could work together</p>
                <h3 className="mt-3 text-2xl font-bold text-white">Start with one customer question.</h3>
                <ol className="mt-6 list-decimal space-y-5 pl-5 text-base leading-relaxed text-slate-200">
                  <li><strong className="text-white">Understand it.</strong> You or an employee shares the question. We connect it to what your business already knows and confirm the answer.</li>
                  <li><strong className="text-white">Choose the next useful action.</strong> We agree on the result, who does the work, and the scope and cost.</li>
                  <li><strong className="text-white">Prepare and review.</strong> We develop a useful answer for your website and employee follow-up. You review it before it is used.</li>
                  <li><strong className="text-white">Check and keep learning.</strong> We verify what was completed, retain the answer, and learn from customer feedback. If we pause, we keep a clear place to resume.</li>
                </ol>
                <p className="mt-6 border-t border-slate-700 pt-5 text-sm leading-relaxed text-slate-300">We build the useful connections around your priorities, existing systems, and budget, one agreed step at a time.</p>
              </aside>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800/70 bg-slate-950 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-4xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Study the approach</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">The website is part of the working relationship.</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                NTA is more than a brochure. It is a course and an educational platform built around real businesses. The books, lessons, conversations, case studies, and tools let you study how we think, how we explain the work, and why we begin by learning how a real business works before we recommend what to build.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              <Link to="/better-business-book" className="group rounded-2xl border border-slate-700/80 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-cyan-400/60">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">New to business?</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Better Business Building Book</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">Start with practical business foundations and the questions that shape good decisions.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">Start reading <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
              <Link to="/practical-ai-for-small-business" className="group rounded-2xl border border-slate-700/80 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-blue-400/60">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-300">Ready for AI?</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Practical AI Guide</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">Understand where AI fits in the real work before choosing tools or changing how you operate.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">Explore the guide <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
              <Link to="/knowledge" className="group rounded-2xl border border-slate-700/80 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-violet-400/60">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-300">Want depth?</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Knowledge Library</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">Study the ideas, examples, and lessons that make the NTA approach understandable.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">Keep learning <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
              <Link to="/case-studies" className="group rounded-2xl border border-slate-700/80 bg-slate-900/70 p-6 transition hover:-translate-y-1 hover:border-emerald-400/60">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-emerald-300">Want to see the work?</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Case Studies</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">See how the system takes shape around actual businesses and real working situations.</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">See the work <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" /></span>
              </Link>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800/70 bg-blue-950/20 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-4xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">What makes the approach different</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">Tools matter. Understanding comes first.</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                A prompt can help with one task. NTA first looks at the larger system—the owner, employees, customers, website, knowledge, follow-up, and tools—then helps the business use AI in a practical way that supports how the team already works.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-blue-900/60 bg-slate-950/60 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">Start with the business</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Understand how the work really happens.</h3>
                <p className="mt-3 leading-relaxed text-slate-300">We begin with the owner and, with permission, talk with the people throughout the company. The receptionist, office staff, technicians, managers, and salespeople each know part of how the business works.</p>
              </div>
              <div className="rounded-2xl border border-blue-900/60 bg-slate-950/60 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-300">Take one useful step</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Improve what matters now.</h3>
                <p className="mt-3 leading-relaxed text-slate-300">Sometimes it starts with a question, a simple process change, a page of information, or a tool people are not using fully. We help you choose the small next step that creates useful learning without trying to fix everything at once.</p>
              </div>
              <div className="rounded-2xl border border-blue-900/60 bg-slate-950/60 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-300">Learn in the real work</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Do it with us—or watch us do it with you.</h3>
                <p className="mt-3 leading-relaxed text-slate-300">Rick teaches as the work is being done. You and your team can see how the useful pieces fit, ask questions, and gain confidence while NTA carries the technical learning and implementation that would otherwise take time away from the business.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800/70 bg-slate-950 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-4xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">What you are really getting</p>
              <h2 className="mt-3 text-3xl font-bold text-white md:text-5xl">Decades of experience, made available before the first conversation.</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-300">
                NTA is more than a brochure or a collection of AI tools. Rick has put years of business and sales experience into the website, the education, the questions, and the working processes so a prospect can begin with an informed conversation.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-slate-400">
                AI can help carry the knowledge and connect the work. It does not replace the judgment that comes from understanding a business owner, noticing what is not being said, and seeing the direction the business needs to take.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cyan-300">Learn before—and while—you build</p>
                <h3 className="mt-3 text-xl font-semibold text-white">See how NTA thinks and works.</h3>
                <p className="mt-3 leading-relaxed text-slate-300">The books, guides, lessons, and case studies make the approach understandable before a paid engagement begins, then remain useful while the work takes shape.</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-blue-300">Arrive with context</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Start with the real business.</h3>
                <p className="mt-3 leading-relaxed text-slate-300">The online path helps surface needs, strengths, and questions so the first conversation can move toward something useful.</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-6">
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-violet-300">Choose honestly</p>
                <h3 className="mt-3 text-xl font-semibold text-white">Understand the work before you commit.</h3>
                <p className="mt-3 leading-relaxed text-slate-300">NTA explains the next step, scope, and cost clearly. If the fit is not right, you should be able to walk away with more understanding than you started with.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800/70 bg-slate-900/35 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">What you can expect</p>
              <h2 className="mt-3 text-3xl font-bold md:text-5xl">A working relationship, not a disconnected package.</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-400">
                NTA is a Digital Growth Office for business owners who want practical guidance, useful systems, and work that makes sense.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {EXPECTATIONS.map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-6">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-3 text-xl font-bold text-white">{title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800/70 bg-slate-950 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">How we work together</p>
              <h2 className="mt-3 text-3xl font-bold md:text-5xl">Understand the business. Make the next right move.</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-400">
                This is not a rigid process or a package. It is the way we work together to understand the business, decide what matters now, and keep moving forward without pretending every business starts in the same place. Sometimes the next right move is a small improvement, a lesson, or watching us set up the next useful piece with you.
              </p>
            </div>

            <div className="space-y-4">
              {JOURNEY.map(item => (
                <article key={item.number} className="flex flex-col gap-5 rounded-2xl border border-slate-800 bg-slate-900/60 p-6 md:flex-row md:items-center md:p-7">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-600/15 text-lg font-black text-blue-300">
                    {item.number}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white">{item.title}</h3>
                    <p className="mt-2 text-base leading-relaxed text-slate-400">{item.text}</p>
                  </div>
                  <JourneyLink item={item} />
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800/70 bg-slate-900/35 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="mx-auto mb-12 max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-300">Where NTA helps</p>
              <h2 className="mt-3 text-3xl font-bold md:text-5xl">The system grows around the business.</h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-400">
                We can begin with one priority and expand only when the next piece is useful.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {AREAS.map(({ icon: Icon, title, text }) => (
                <article key={title} className="rounded-2xl border border-slate-800 bg-slate-950/80 p-7">
                  <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-300">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{title}</h3>
                  <p className="mt-3 leading-relaxed text-slate-400">{text}</p>
                </article>
              ))}
            </div>

            <div className="mt-10 rounded-2xl border border-blue-400/20 bg-blue-950/20 p-6 text-center md:p-8">
              <p className="text-lg font-semibold text-blue-100">
                Based in Mason City, Iowa, NTA works with businesses throughout North Iowa, southern Minnesota, and nationally.
              </p>
            </div>
          </div>
        </section>

        <section className="border-b border-slate-800/70 bg-slate-950 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-5xl">
            <div className="grid gap-6 md:grid-cols-3">
              <Link to="/case-studies" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition-colors hover:border-slate-600">
                <h3 className="text-xl font-bold text-white">See the work</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">Review real NTA case studies and see how the system takes shape around an actual business.</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300">View case studies <ArrowRight className="h-4 w-4" /></span>
              </Link>
              <Link to="/operating-system" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition-colors hover:border-slate-600">
                <h3 className="text-xl font-bold text-white">See the method</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">See how the NTA Operating System™ and Digital Growth Office™ work together.</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300">Explore the system <ArrowRight className="h-4 w-4" /></span>
              </Link>
              <Link to="/contact" className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition-colors hover:border-slate-600">
                <h3 className="text-xl font-bold text-white">Ask a question</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">If you are not ready to book a time, call, text, or send a message in your own words.</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-300">Contact NTA <ArrowRight className="h-4 w-4" /></span>
              </Link>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-blue-950 via-slate-950 to-slate-950 px-6 py-24 text-center">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-300">Ready when you are</p>
            <h2 className="mt-4 text-3xl font-bold md:text-5xl">Let’s talk about what your business needs next.</h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Start with the free audit, schedule a Discovery Meeting, or call Rick directly. The first step is a useful conversation—not a hard sell.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/free-audit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white transition-colors hover:bg-blue-500">
                Start the Free Audit
                <ArrowRight className="h-5 w-5" />
              </Link>
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-600 bg-slate-900/60 px-7 py-4 font-semibold text-white transition-colors hover:border-slate-400 hover:bg-slate-800">
                <Calendar className="h-5 w-5" />
                Schedule a Discovery Meeting
              </a>
            </div>
            <p className="mt-5 text-sm text-slate-400">
              Or call/text <a href={`tel:${PHONE}`} className="font-semibold text-blue-300 hover:text-blue-200">{PHONE_DISPLAY}</a>
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
