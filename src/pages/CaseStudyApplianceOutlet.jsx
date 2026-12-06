import { Link } from 'react-router-dom';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';
import SEOHead from '@/components/shared/SEOHead';
import { APPLIANCE_OUTLET_CASE } from '@/data/applianceOutletCase';

export default function CaseStudyApplianceOutlet() {
  return <div className="min-h-screen bg-slate-950 text-slate-300">
    <SEOHead
      title="Appliance Outlet Supercenter | Published Client Work | NTA"
      description={APPLIANCE_OUTLET_CASE.description}
      canonical="https://newtechadvertising.com/case-studies/appliance-outlet"
      articleData={{
        title: APPLIANCE_OUTLET_CASE.headline,
        description: APPLIANCE_OUTLET_CASE.description,
        author: 'Rick Hesse',
        datePublished: APPLIANCE_OUTLET_CASE.publishedDate,
        dateModified: APPLIANCE_OUTLET_CASE.modifiedDate,
        slug: '/case-studies/appliance-outlet'
      }}
    />
    <MarketingNav />
    <main className="mx-auto max-w-4xl px-6 pb-20 pt-28">
      <Link to="/case-studies" className="text-cyan-300 hover:text-white">← All NTA Case Studies</Link>
      <p className="mt-9 text-sm font-bold uppercase tracking-widest text-cyan-300">Active client · Published work and an ongoing relationship · Updated December 6, 2026</p>
      <h1 className="mt-4 text-4xl font-extrabold leading-tight text-white md:text-5xl">{APPLIANCE_OUTLET_CASE.headline}</h1>
      <p className="mt-6 text-xl leading-9">The first practical step was video-first marketing. By December, that work included a published client video and a website updated to match the campaign. Examine the delivered work below, then explore the earlier story of how the relationship began.</p>
      <div className="mt-10 space-y-10 leading-8">
        <section className="rounded-2xl border border-cyan-500/30 bg-slate-900 p-6 sm:p-7" aria-labelledby="published-client-work">
          <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">Published work · {APPLIANCE_OUTLET_CASE.workDateLabel}</p>
          <h2 id="published-client-work" className="mt-3 text-3xl font-bold text-white">A current campaign customers can find on the website</h2>
          <dl className="mt-6 space-y-4">
            <div><dt className="font-bold text-white">The need</dt><dd>{APPLIANCE_OUTLET_CASE.need}</dd></div>
            <div><dt className="font-bold text-white">What we delivered</dt><dd>{APPLIANCE_OUTLET_CASE.work}</dd></div>
            <div><dt className="font-bold text-white">What is verified</dt><dd>{APPLIANCE_OUTLET_CASE.observed} {APPLIANCE_OUTLET_CASE.resultLimit}</dd></div>
          </dl>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a href={APPLIANCE_OUTLET_CASE.videoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-center font-bold text-white hover:bg-blue-500">{APPLIANCE_OUTLET_CASE.videoLabel} ↗</a>
            <a href={APPLIANCE_OUTLET_CASE.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-slate-600 px-5 py-3 text-center font-bold text-white hover:border-slate-400">Visit the client’s public website ↗</a>
          </div>
          <p className="mt-3 text-sm leading-6 text-slate-400">{APPLIANCE_OUTLET_CASE.videoContext}</p>
          <p className="mt-6">{APPLIANCE_OUTLET_CASE.lesson}</p>
        </section>
        <details className="rounded-2xl border border-slate-700 bg-slate-900/40 p-6 sm:p-7">
          <summary className="min-h-11 cursor-pointer text-xl font-bold text-white">Read the earlier story: how the first step changed</summary>
          <div className="mt-6 space-y-10">
<p className="mt-6 text-xl leading-9">I first talked with Scott. He understood the bigger possibilities I was describing, and I got excited. I built too much, too soon. The first proposal was more than the business was ready to spend before I had proven myself. Going back to the video-first marketing they really needed opened the door to a working relationship—and now we're building from there.</p>
        <section className="rounded-2xl border border-cyan-500/30 bg-slate-900 p-7">
          <p className="text-sm font-bold uppercase tracking-widest text-cyan-300">The journey before the sale</p>
          <h2 className="mt-2 text-3xl font-bold text-white">Show me before you sell me</h2>
          <p className="mt-4">My first contact was Scott. We connected over marketing and what technology might make possible for Appliance Outlet. Scott understood what I wanted to build, and that encouraged me to keep going. As Don became involved, we learned more about the practical side of the business. I put together a much bigger proposal than they were ready for. They had a reasonable concern: it cost too much to commit before I had proven what I could do for them. Instead of pushing it, I came back to what they really needed first—video-first marketing. That was the work they agreed to start with.</p>
          <p className="mt-3">The October story below preserves how the relationship began. Demonstrations and larger proposals are identified separately from the published marketing work above.</p>
        </section>
        <section><h2 className="text-2xl font-bold text-white">The path from first contact to an agreement</h2>
          <ol className="mt-5 space-y-6">
            <li><h3 className="font-bold text-cyan-300">1. First contact: Scott and I start talking</h3><p className="mt-2">I started with Scott—not with a meeting of all the decision-makers. He knew advertising from years in radio sales and understood the opportunities in better marketing, product information and connecting the website with what the business actually had to sell. We followed up about inventory, their existing social-media work and advertising spending. His interest made me feel we could do something much bigger together.</p></li>
            <li><h3 className="font-bold text-cyan-300">2. Don joins: the practical details come into focus</h3><p className="mt-2">When Don became involved, the conversation grew more specific. We discussed how individual appliances differ by condition and damage, where they are stored, retail versus wholesale pricing, receiving and delivery, parts purchasing and financial controls. Clover was part of retail sales; QuickBooks Enterprise mattered for inventory and accounting. I began building website and workflow demonstrations that Scott and Don could examine and correct. They were working examples, not completed integrations.</p></li>
            <li><h3 className="font-bold text-cyan-300">3. Early October: I get excited and overbuild the first proposal</h3><p className="mt-2">Scott understood my vision, and I got ahead of myself. I worked through a broad connected plan for inventory, wholesale workflows, a private office, website connections and ongoing marketing. The proposal called for $5,000 in setup and $2,500 per month. It was too much money and too much commitment before I'd proven myself to them. Their hesitation mattered. Don also needed confidence that any system would respect the way he already managed records and finances. Looking back, I was trying to sell the bigger future before earning the first step.</p></li>
            <li><h3 className="font-bold text-cyan-300">4. October 15–16: I come back to what they actually need first</h3><p className="mt-2">I reconsidered the whole approach. Their immediate need was marketing, and I should have started there. I returned with a video-first marketing plan, built around useful videos, a recognizable local brand and distribution shaped by what the store actually needed—not a rigid post count. I showed a sample website, video ideas and my proposed Appliance Guy character. These were ideas they could react to, not finished or approved campaigns. This was a practical opportunity to prove our work before asking them to trust a much larger system.</p></li>
            <li><h3 className="font-bold text-cyan-300">5. October 17: The marketing relationship is approved</h3><p className="mt-2">After Rick met with Don and owner John, Appliance Outlet approved the video-first marketing package. This was an agreement to begin marketing work, not approval of the earlier full inventory and operations implementation or of every future advertising expense. Scott remained closely involved in marketing coordination.</p></li>
            <li><h3 className="font-bold text-cyan-300">6. October 18–20: Keep discussing, demonstrating and refining</h3><p className="mt-2">The conversation continued after the sale. Rick prepared a television-first advertising recommendation for Don to consider, along with branded proposal materials, educational videos and examples. It was a recommendation for discussion, not a separately approved television campaign. Meanwhile, the team began connecting existing social accounts and preparing a private workspace with distinct views: marketing for Scott, marketing and financial information for Don, and a broader company overview for John.</p></li>
          </ol>
        </section>
        <section className="rounded-2xl border border-slate-700 bg-slate-900/70 p-7">
          <h2 className="text-2xl font-bold text-white">See what we actually showed along the way</h2>
          <p className="mt-3">This was not a single pitch followed by a yes or no. We used examples, reviewed the details and changed direction as Scott and Don helped clarify the business. These earlier materials remain part of the story, even though the final starting agreement was narrower than the first proposal.</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <a className="rounded-xl border border-cyan-500/30 p-5 hover:border-cyan-300" href="https://smart-appliance-deals.base44.app/" target="_blank" rel="noopener noreferrer"><strong className="block text-white">Explore the sample customer website ↗</strong><span className="mt-2 block text-sm">A concrete example they could inspect and respond to—not the finished live website</span></a>
            <a className="rounded-xl border border-cyan-500/30 p-5 hover:border-cyan-300" href="https://youtu.be/GaKXps01M7U" target="_blank" rel="noopener noreferrer"><strong className="block text-white">Watch an early video demonstration ↗</strong><span className="mt-2 block text-sm">An example of the brand-building direction under discussion, not an approved campaign</span></a>
            <Link className="rounded-xl border border-cyan-500/30 p-5 hover:border-cyan-300" to="/knowledge/truth-about-business-growth/show-me-before-you-sell-me"><strong className="block text-white">Read “Show Me Before You Sell Me” →</strong><span className="mt-2 block text-sm">The earlier teaching piece explaining how questions, demonstrations and scope developed together</span></Link>
            <Link className="rounded-xl border border-cyan-500/30 p-5 hover:border-cyan-300" to="/contact"><strong className="block text-white">Discuss a campaign for your business →</strong><span className="mt-2 block text-sm">Start with your business needs and a practical first step</span></Link>
          </div>
          <h3 className="mt-8 text-xl font-bold text-white">What changed when they talked back</h3>
          <p className="mt-3">Scott helped connect the sales and marketing questions to the products and the way customers shop. Don pressed on recordkeeping, QuickBooks, financial accountability and how the work would fit daily routines. Those were not objections to brush aside. They changed what we proposed. The larger inventory-and-marketing system became a set of possibilities to demonstrate and test, while the first paid engagement became a focused video-first program that the owners could understand and authorize.</p>
          <p className="mt-3">We also separated setup work, ongoing services and advertising spend in the early proposal. That mattered because agreeing to marketing help does not automatically authorize inventory-system development or an unlimited media budget. By the time Don and John approved the monthly marketing relationship on October 17, the starting point was different from the initial concept—and better aligned with their immediate decision.</p>
          <p className="mt-3">The conversations did not stop with the sale. The later advertising recommendation, account access coordination, educational videos and role-based workspace grew out of the same practice: show the work, ask what fits, revise it, and let the client participate in what happens next.</p>
        </section>
        <section><h2 className="text-2xl font-bold text-white">The proposal changed because the conversation mattered</h2><p className="mt-3">The first proposal was too ambitious for a new relationship. I had become excited because Scott understood what I was trying to do, but understanding the vision was not the same as being ready to buy it. The original larger system proposal, the revised video-first offer and the later television-first recommendation should not be confused. They represent different stages of listening and problem-solving. The approved starting relationship is the monthly video-first marketing package. Broader business-system work and any separate media buys require their own decisions and authorization.</p><p className="mt-3">That is the lesson behind the case study: show the possibilities, invite questions, revise what does not fit and begin with work the business is ready to use.</p></section>

        <section><h2 className="text-2xl font-bold text-white">Start with the business, not the technology</h2><p className="mt-3">Appliance Outlet serves customers choosing appliances from a changing local inventory, with product details and different responsibilities across the team. Early conversations with Scott and Don revealed why marketing cannot be treated as an isolated activity. The goal became to understand the business first, then connect useful tools around its real needs.</p></section>
        <section><h2 className="text-2xl font-bold text-white">From proposal to active client</h2><p className="mt-3">On October 17, Appliance Outlet approved a monthly video-first marketing relationship with New Tech Advertising. The initial work focuses on building a recognizable local brand through useful video and coordinated distribution, rather than promising a fixed number of posts. Facebook, Instagram, TikTok and YouTube are part of the planned channel mix, alongside website and business-profile work.</p></section>
        <section><h2 className="text-2xl font-bold text-white">Different people need different dashboards</h2><p className="mt-3">Early workspace planning separated the needs of Scott, Don and John so each could understand the information relevant to their role. That planning is part of the October development story; this update verifies the public campaign and website work.</p></section>
        <section><h2 className="text-2xl font-bold text-white">Speak or Type: work naturally</h2><p className="mt-3">We explored ways for people to communicate requests by speaking or typing instead of mastering complicated software. Those early demonstrations do not establish unattended execution. The practical aim remains to fit the work around the people using it.</p></section>
        <section><h2 className="text-2xl font-bold text-white">One connected marketing relationship</h2><p className="mt-3">The December example connects a published campaign video and the customer website around one current message. Client review and approval remain part of the working relationship. Broader inventory and financial-system possibilities are separate from the marketing work documented here.</p></section>
          </div>
        </details>
        <section className="rounded-2xl border border-cyan-500/30 bg-slate-900 p-7"><h2 className="text-2xl font-bold text-white">Where things stand</h2><p className="mt-3">As of December 6, 2026, the video-first relationship has progressed to published client work. The December 4 website update and December campaign video can be examined through the public links above. This case documents that delivery; it does not establish an increase in leads, sales or return on investment. Further updates will distinguish work completed, client-reported feedback and measured business results.</p><p className="mt-4 font-semibold text-cyan-300">Every step is a collaboration.</p></section>
      </div>
      <div className="mt-12 border-t border-slate-800 pt-7"><Link className="text-cyan-300 hover:text-white" to="/knowledge/truth-about-business-growth/show-me-before-you-sell-me">Read the earlier lesson: Show Me Before You Sell Me →</Link></div>
    </main><SiteFooter />
  </div>;
}