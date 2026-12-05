import { STREAMING_CAMPAIGN_GUIDE as guide } from '@/data/streamingCampaignGuide';

export default function StreamingCampaignGuide() {
  return (
    <section className="border-y border-slate-800 bg-slate-900/50 px-6 py-16" aria-labelledby="streaming-campaign-guide">
      <div className="mx-auto max-w-6xl">
        <h2 id="streaming-campaign-guide" className="text-3xl font-black leading-tight text-white">{guide.heading}</h2>
        <p className="mt-5 max-w-3xl leading-7 text-slate-300">{guide.introduction}</p>
        <ol className="mt-8 grid gap-5 md:grid-cols-2">
          {guide.steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl border border-slate-700 bg-slate-950/60 p-6">
              <p className="font-bold text-violet-300">Step {index + 1}</p>
              <h3 className="mt-2 text-xl font-bold text-white">{step.title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{step.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 max-w-3xl leading-7 text-slate-300">{guide.note}</p>
      </div>
    </section>
  );
}
