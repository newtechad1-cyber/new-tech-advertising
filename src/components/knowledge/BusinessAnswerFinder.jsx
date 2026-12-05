import { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { ANSWER_TOPICS, ANSWER_SEARCH_RESOURCES, findBusinessAnswers } from '@/lib/businessAnswerSearch';
import { trackJourneyEvent } from '@/lib/journeyAnalytics';

export default function BusinessAnswerFinder({ query, setQuery, topic, setTopic }) {
  const results = useMemo(() => findBusinessAnswers(query, topic), [query, topic]);
  const [showAll, setShowAll] = useState(false);
  const headingRef = useRef(null);
  const inputRef = useRef(null);
  const active = Boolean(query.trim()) || topic !== 'all';
  const visible = showAll ? results : results.slice(0, 8);
  const selectedTopic = ANSWER_TOPICS.find(item => item.id === topic);

  const changeQuery = value => { setQuery(value); setShowAll(false); };
  const chooseTopic = id => {
    setTopic(id);
    setShowAll(false);
    trackJourneyEvent('answer_topic_chosen', { route: '/knowledge/questions', step: id, source: 'question_finder' });
    if (id !== 'all') requestAnimationFrame(() => headingRef.current?.focus());
  };
  const reset = () => { setQuery(''); setTopic('all'); setShowAll(false); inputRef.current?.focus(); };
  const submit = event => {
    event.preventDefault();
    trackJourneyEvent('answer_search_submitted', {
      route: '/knowledge/questions',
      step: results.length ? 'has_results' : 'no_results',
      source: 'question_finder',
    });
    headingRef.current?.focus();
  };
  const openGuide = () => {
    window.dispatchEvent(new CustomEvent('nta:open-growth-guide', {
      detail: {
        source: 'question_finder',
        path: '/knowledge/questions',
        title: 'Find an answer',
        question: query.trim() || selectedTopic?.label || 'Help me think through a question about my business.',
      },
    }));
  };

  return (
    <section id="find-an-answer" className="scroll-mt-24 border-b border-slate-800 bg-slate-950 px-6 py-10" aria-labelledby="answer-finder-heading">
      <div className="mx-auto max-w-6xl">
        <h2 id="answer-finder-heading" className="text-2xl font-black text-white md:text-3xl">Describe it in your own words.</h2>
        <p className="mt-3 max-w-3xl leading-7 text-slate-300">Search practical answers and lessons from Rick Hesse. Try the situation you are facing, even if you do not know what to call it.</p>
        <form role="search" onSubmit={submit} className="mt-6 flex flex-col gap-3 sm:flex-row">
          <label htmlFor="business-answer-query" className="sr-only">Search answers and lessons</label>
          <div className="relative min-w-0 flex-grow">
            <Search className="pointer-events-none absolute left-4 top-4 h-5 w-5 text-slate-400" aria-hidden="true" />
            <input
              ref={inputRef} id="business-answer-query" type="search" value={query} maxLength={240}
              onChange={event => changeQuery(event.target.value)}
              placeholder="Try: people visit my website but nobody calls"
              className="min-h-14 w-full rounded-xl border border-slate-600 bg-slate-900 py-3 pl-12 pr-4 text-base text-white placeholder:text-slate-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
            />
          </div>
          <button type="submit" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl bg-blue-600 px-7 py-3 font-bold text-white hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300">Find answers <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
        </form>

        <fieldset className="mt-7">
          <legend className="font-bold text-slate-200">Or start with a familiar problem</legend>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ANSWER_TOPICS.map(item => (
              <button key={item.id} type="button" aria-pressed={topic === item.id} onClick={() => chooseTopic(topic === item.id ? 'all' : item.id)}
                className={'min-h-14 rounded-xl border px-4 py-4 text-left font-semibold leading-6 transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ' + (topic === item.id ? 'border-cyan-300 bg-cyan-950/40 text-white' : 'border-slate-700 bg-slate-900/55 text-slate-200 hover:border-cyan-400/60')}>
                {item.label}
              </button>
            ))}
          </div>
        </fieldset>

        {active && (
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 ref={headingRef} tabIndex={-1} className="scroll-mt-24 text-2xl font-black text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">Matching answers and lessons</h2>
              {selectedTopic && <button type="button" onClick={() => { chooseTopic('all'); inputRef.current?.focus(); }} className="min-h-11 rounded-lg px-3 py-2 font-semibold text-cyan-300 hover:text-white">Search all topics</button>}
              <button type="button" onClick={reset} className="inline-flex min-h-11 items-center gap-2 rounded-lg px-3 py-2 font-semibold text-cyan-300 hover:text-white"><X className="h-4 w-4" aria-hidden="true" /> Clear search and topic</button>
            </div>
            <p role="status" aria-live="polite" aria-atomic="true" className="mt-3 text-sm leading-6 text-slate-300">
              {results.length ? 'Showing ' + visible.length + ' of ' + results.length + ' matching resources.' : 'No matching answers or lessons.'}
              {selectedTopic ? ' Topic: ' + selectedTopic.label + '.' : ''}
            </p>
            {results.length ? (
              <>
                <div className="mt-6 grid gap-5 md:grid-cols-2">
                  {visible.map(item => (
                    <article key={item.path} className="flex min-w-0 flex-col rounded-2xl border border-slate-700 bg-slate-900/60 p-6">
                      <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">{item.kind === 'answer' ? 'Short answer' : 'Full lesson'} · Rick Hesse</p>
                      <h3 className="mt-3 text-xl font-bold leading-7 text-white">
                        <Link to={item.path} onClick={() => trackJourneyEvent('answer_resource_opened', { route: '/knowledge/questions', step: item.slug, source: 'question_finder' })} className="rounded hover:text-cyan-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">{item.title}</Link>
                      </h3>
                      <p className="mt-4 flex-grow leading-7 text-slate-300">{item.summary}</p>
                      <Link to={item.path} onClick={() => trackJourneyEvent('answer_resource_opened', { route: '/knowledge/questions', step: item.slug, source: 'question_finder' })} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded font-bold text-cyan-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-cyan-300">
                        {item.kind === 'answer' ? 'Read the answer' : 'Read the lesson'} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                    </article>
                  ))}
                </div>
                {!showAll && results.length > 8 && <button type="button" onClick={() => setShowAll(true)} className="mt-6 min-h-12 rounded-xl border border-slate-600 px-5 py-3 font-bold text-white hover:border-cyan-300">Show all {results.length} matches</button>}
              </>
            ) : (
              <div className="mt-6 rounded-2xl border border-slate-700 bg-slate-900/60 p-6">
                <h3 className="text-xl font-bold text-white">Try a shorter phrase or another topic.</h3>
                <p className="mt-3 leading-7 text-slate-300">For example, try “website inquiries,” “customer follow-up” or “what should I post.” Clear the topic if it is narrowing the results too much.</p>
              </div>
            )}
            <div className="mt-7 rounded-2xl border border-blue-400/25 bg-blue-950/20 p-6">
              <h3 className="text-xl font-bold text-white">Want to talk through your situation?</h3>
              <p className="mt-3 leading-7 text-slate-300">Your Digital Growth Guide™ can help you explore it. Your question opens as a draft for you to edit and send.</p>
              <button type="button" onClick={openGuide} className="mt-4 min-h-12 rounded-xl border border-slate-600 px-5 py-3 font-bold text-white hover:border-blue-300">Ask Your Digital Growth Guide</button>
            </div>
          </div>
        )}
        {!active && <p className="mt-6 text-sm leading-6 text-slate-400">Search {ANSWER_SEARCH_RESOURCES.filter(item => item.kind === 'answer').length} answers and {ANSWER_SEARCH_RESOURCES.filter(item => item.kind === 'lesson').length} lessons, or browse the questions below.</p>}
      </div>
    </section>
  );
}
