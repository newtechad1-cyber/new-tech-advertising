import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  ArrowRight, Globe, MessageSquare, 
  BarChart, Zap, Brain, Target, Megaphone, FolderKanban, Cpu
} from 'lucide-react';
import SEOHead from '@/components/shared/SEOHead';
import MarketingNav from '@/components/nav/MarketingNav';
import SiteFooter from '@/components/marketing/SiteFooter';

const DIGITAL_GROWTH_OFFICE_FAQS = [
  {
    question: "What is a Digital Growth Office?",
    answer: "A Digital Growth Office is a connected working system that brings together a small business's website, visibility, customer relationships, follow-up, business knowledge, practical AI, and internal work so the pieces support one another instead of operating as disconnected tools."
  },
  {
    question: "How can a Digital Growth Office help a small business?",
    answer: "It helps a business see what is already working, identify gaps, connect information and follow-up, reduce repeated work where appropriate, and give people a clearer way to use AI without handing important judgment or customer promises to technology."
  },
  {
    question: "Does every business need the same Digital Growth Office?",
    answer: "No. NTA starts by understanding how the business actually works, what the owner and team already use, and what problem deserves attention first. The system is built in the order that makes sense for that business rather than from a fixed package of tools."
  },
  {
    question: "Where does AI fit in a Digital Growth Office?",
    answer: "AI can help organize information, prepare content and follow-up, identify patterns, monitor work, and support repeated tasks. People remain responsible for direction, approvals, relationships, promises, and consequential decisions."
  }
];

const DIGITAL_GROWTH_OFFICE_SERVICE = {
  name: "NTA Digital Growth Office",
  serviceType: "Practical AI and connected digital growth system for small business",
  description: "NTA helps small-business owners connect website, visibility, customer relationships, follow-up, business knowledge, practical AI, and operations into one understandable working system.",
  areaServed: "United States",
  audience: "Small-business owners and owner-led teams"
};

export default function NTAOperatingSystem() {
  const fadeIn = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
  };

  const capabilities = [
    {
      title: "Digital Foundation",
      desc: "Website, search presence, local listings, accessibility, and the information customers need to trust the business.",
      icon: Globe,
      label: "Public Growth System"
    },
    {
      title: "Visibility and Content",
      desc: "Articles, social content, videos, campaigns, educational resources, and ongoing publishing.",
      icon: Megaphone,
      label: "Public Growth System"
    },
    {
      title: "Leads and Sales",
      desc: "Lead capture, CRM organization, follow-up, sales conversations, proposals, and opportunity tracking.",
      icon: Target,
      label: "Connected Operations"
    },
    {
      title: "Customer Relationships",
      desc: "Reviews, referrals, communication, retention, and systems that help customers stay connected.",
      icon: MessageSquare,
      label: "Digital Growth Office"
    },
    {
      title: "AI and Automation",
      desc: "Practical automation for repetitive work, communication, content support, and business intelligence.",
      icon: Zap,
      label: "Connected Operations"
    },
    {
      title: "Business Knowledge",
      desc: "Turn the owner’s experience, processes, answers, and expertise into an organized business asset.",
      icon: Brain,
      label: "Digital Growth Office"
    },
    {
      title: "Operations and Back Office",
      desc: "Customers, scheduling, invoicing, tasks, documents, internal workflows, and team visibility.",
      icon: FolderKanban,
      label: "Connected Operations"
    },
    {
      title: "Measurement and Direction",
      desc: "Reports, priorities, recommendations, and the next useful action as the business learns and improves.",
      icon: BarChart,
      label: "Digital Growth Office"
    }
  ];

  const views = [
    {
      title: "Business Owner",
      desc: "Sees priorities, leads, customers, approvals, results, and what needs attention."
    },
    {
      title: "Team Members",
      desc: "See the tasks, customers, content, and workflows relevant to their role."
    },
    {
      title: "NTA",
      desc: "Helps manage strategy, implementation, campaigns, automation, and continuous improvement."
    },
    {
      title: "AI Workforce",
      desc: "Assists with monitoring, organization, recommendations, content, and repetitive work under human direction."
    }
  ];

  return (
    <div className="bg-slate-950 min-h-screen text-slate-200 font-sans selection:bg-blue-500/30 overflow-x-hidden">
      <SEOHead 
        title="NTA Digital Growth Office™ | One Connected Business Growth System"
        description="The NTA Digital Growth Office connects your website, marketing, customer relationships, AI, business knowledge, and operations into one practical growth system."
        faqs={DIGITAL_GROWTH_OFFICE_FAQS}
        serviceData={DIGITAL_GROWTH_OFFICE_SERVICE}
      />
      <MarketingNav />
      <main id="main-content" tabIndex={-1} className="flex-1 min-w-0 scroll-mt-16 focus:outline-none">

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[100px] mix-blend-screen pointer-events-none"></div>
        </div>

        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/80 border border-slate-800 text-blue-400 text-sm font-medium tracking-wide uppercase mb-8 backdrop-blur-md shadow-2xl"
          >
            <Cpu className="w-4 h-4" /> The NTA Digital Growth Office™
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold text-white tracking-tight leading-tight mb-8"
          >
            One Connected System to Help You Run and Grow Your Business
          </motion.h1>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mb-12 max-w-4xl mx-auto"
          >
            <h2 className="text-2xl md:text-3xl font-semibold text-white mb-4">What is a Digital Growth Office?</h2>
            <p className="speakable text-xl md:text-2xl text-slate-300 font-light leading-relaxed">
              A Digital Growth Office is a connected working system that brings together your website, visibility, customer relationships, follow-up, business knowledge, practical AI, and internal work so the pieces support one another instead of operating as disconnected tools.
            </p>
            <p className="text-lg md:text-xl text-slate-400 mt-6 leading-relaxed">
              NTA starts with the way your business actually works, organizes what you already have, identifies what is missing, and builds the next useful connection in the right order. Inside the NTA Authority System, the Digital Growth Office is where knowledge becomes working decisions, approved actions, tracked progress, and retained business intelligence instead of remaining disconnected content.
            </p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
          >
            <Link to="/growth-conversation" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all shadow-lg hover:shadow-blue-500/25">
              Start Your Growth Conversation
            </Link>
            <Link to="/work-with-nta" className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all border border-slate-700 hover:border-slate-600">
              See How NTA Works
            </Link>
          </motion.div>

          {/* The client-facing process lives on Work With NTA. */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="max-w-3xl mx-auto rounded-2xl border border-slate-700 bg-slate-900/70 px-6 py-7 shadow-xl"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400 mb-3">How NTA works with a business</p>
            <p className="text-lg text-slate-300 leading-relaxed">
              We build your Digital Growth Office with a Working Brain shaped around your business. It connects the knowledge, decisions, and next actions behind the work, with AI doing useful jobs and people guiding the decisions. The client-facing process begins by understanding the business:
            </p>
            <p className="mt-4 text-xl md:text-2xl font-semibold text-white">
              Understand <span className="text-slate-500">→</span> Involve <span className="text-slate-500">→</span> Plan <span className="text-slate-500">→</span> Build <span className="text-slate-500">→</span> Improve
            </p>
            <Link to="/work-with-nta" className="mt-5 inline-flex items-center gap-2 text-blue-400 font-semibold hover:text-blue-300">
              See the client process <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="py-20 relative border-t border-slate-800/50 bg-blue-950/10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400 mb-3">The operational center of the NTA Authority System</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Authority becomes useful when the business can act on it.</h2>
            <p className="text-xl text-slate-300 leading-relaxed">
              The Knowledge Library preserves what NTA knows. Practical AI explains where AI genuinely helps. AI Search Visibility helps that knowledge become easier to understand and find. The Digital Growth Office connects those ideas to the actual business—its customers, projects, approvals, follow-up, reporting, and next actions.
            </p>
          </div>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { title: 'Knowledge', text: 'Capture and preserve what the owner, team, customers, and NTA learn.', link: '/knowledge' },
              { title: 'Understanding', text: 'Turn that knowledge into practical teaching, answers, and better decisions.', link: '/practical-ai-for-small-business' },
              { title: 'Visibility', text: 'Make useful knowledge easier for people, search engines, and AI systems to understand and retrieve.', link: '/ai-seo' },
              { title: 'Action', text: 'Move approved priorities into real work, track what happened, and improve from the evidence.', link: '/work-with-nta' }
            ].map((item) => (
              <Link key={item.title} to={item.link} className="rounded-2xl border border-slate-700 bg-slate-900/70 p-6 transition hover:border-blue-400/50">
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
                <p className="mt-3 text-slate-400 leading-relaxed">{item.text}</p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-400">Explore <ArrowRight className="w-4 h-4" /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Method versus working environment */}
      <section id="method" className="py-24 relative border-t border-slate-800/50 bg-slate-900/20">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              The NTA Operating System™ helps keep the work connected.<br/>
              <span className="text-blue-400">The NTA Digital Growth Office™ is where useful pieces can come together.</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-slate-900/50 border border-slate-700 rounded-3xl p-10 relative overflow-hidden"
            >
              <h3 className="text-2xl font-bold text-white mb-6">NTA Operating System™</h3>
              <p className="text-slate-400 mb-6">A broader working framework for putting useful improvements in the right order:</p>
              <ul className="space-y-4">
                {[
                  "Understand the business before recommending a tool",
                  "Strengthen the foundation",
                  "Make it easier to be found and trusted",
                  "Connect customer and business information",
                  "Reduce repeated work where it makes sense",
                  "Use AI to support people, not replace judgment",
                  "Review what is working and improve next"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-slate-300">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2.5 shrink-0"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-blue-900/20 to-indigo-900/20 border border-blue-500/30 rounded-3xl p-10 relative overflow-hidden shadow-2xl"
            >
              <h3 className="text-2xl font-bold text-white mb-6">NTA Digital Growth Office™</h3>
              <p className="text-blue-200/80 mb-6">A connected working environment that can bring together:</p>
              <ul className="space-y-4">
                {[
                  "Website and digital presence",
                  "CRM and customer information",
                  "Content and publishing",
                  "Reviews and reputation",
                  "Lead follow-up",
                  "AI and automation",
                  "Business knowledge",
                  "Approvals and next actions",
                  "Tracking, results, and retained evidence",
                  "Reporting and priorities",
                  "Client, team, and NTA collaboration when useful"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-blue-100">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 mt-2.5 shrink-0"></div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section: The client-facing process */}
      <section className="py-24 relative border-t border-slate-800/50">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">The System Behind the Work</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              This page explains how NTA can connect useful pieces. The client-facing process is explained on Work With NTA.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-900/20 to-indigo-900/10 p-8 md:p-10 text-center"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400 mb-4">The client-facing process</p>
            <p className="text-2xl md:text-4xl font-bold text-white leading-relaxed">
              Understand <span className="text-slate-500">→</span> Involve <span className="text-slate-500">→</span> Plan <span className="text-slate-500">→</span> Build <span className="text-slate-500">→</span> Improve
            </p>
            <p className="mt-6 text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed">
              We begin by learning how the business actually works. Then we involve the people closest to the work, agree on the next useful priority, build it alongside you, and keep improving from there.
            </p>
            <Link to="/work-with-nta" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-500">
              See How NTA Works <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Section: Digital Growth Office capabilities */}
      <section className="py-24 relative border-t border-slate-800/50 bg-slate-900/20">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">What the Digital Growth Office Can Help Connect</h2>
            <p className="text-xl text-slate-400">The useful pieces depend on the business, its people, and the work in front of you.</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {capabilities.map((cap, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-slate-900/60 border border-slate-700 rounded-2xl p-6 flex flex-col hover:border-slate-500 transition-colors"
              >
                <div className="w-12 h-12 bg-blue-900/30 rounded-xl flex items-center justify-center mb-6 text-blue-400 border border-blue-800/50">
                  <cap.icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-3">{cap.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-1">{cap.desc}</p>
                <div className="mt-auto inline-block bg-slate-800 text-slate-300 text-xs font-semibold px-3 py-1 rounded-full w-max">
                  {cap.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: One system, different views */}
      <section className="py-24 relative border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">One System, Different Views</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              AI assists the business owner and team. It does not replace judgment, relationships, or responsibility.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {views.map((view, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-slate-800/30 border border-slate-700 rounded-2xl p-8"
              >
                <h3 className="text-xl font-bold text-blue-400 mb-3">{view.title}</h3>
                <p className="text-slate-300">{view.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section: Start with what the business needs now */}
      <section className="py-24 relative border-t border-slate-800/50 bg-slate-900/20">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Start With What The Business Needs Now</h2>
            <p className="text-2xl text-blue-300 font-medium mb-16">
              We do not force every business into the same package. We build the right system in the right order.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-8 hover:border-slate-500 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-slate-700">Start</h3>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> Growth Conversation</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> Free Business Gap Audit</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> Immediate fixes</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> One clear priority</li>
              </ul>
            </div>
            <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-8 hover:border-slate-500 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-slate-700">Build</h3>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> Website and visibility</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> Content system</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> CRM and follow-up</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> Reviews and relationships</li>
              </ul>
            </div>
            <div className="bg-slate-900/80 border border-slate-700 rounded-2xl p-8 hover:border-slate-500 transition-colors">
              <h3 className="text-2xl font-bold text-white mb-6 pb-4 border-b border-slate-700">Expand</h3>
              <ul className="space-y-4 text-slate-300">
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> Automation</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> Back-office workflows</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> AI workforce</li>
                <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0"></div> Reporting & deeper integrations</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section: Connected NTA tools */}
      <section className="py-24 relative border-t border-slate-800/50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeIn}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">Ways to Start Learning and Working Together</h2>
            <p className="text-xl text-slate-400">Explore a useful first step. We will not force every business through the same path.</p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { name: "Growth Conversation", link: "/growth-conversation" },
              { name: "Free Business Gap Audit", link: "/free-audit" },
              { name: "Growth Roadmap", link: "/growth-roadmap-generator" },
              { name: "Relationship Builder", link: "/relationship-builder" },
              { name: "Knowledge Library", link: "/knowledge" },
              { name: "AI Foundations", link: "/knowledge/ai-foundations" },
              { name: "Back-Office Solutions", link: "/back-office-solutions" },
              { name: "Restaurant Solutions", link: "/restaurants" }
            ].map((tool, i) => (
              <Link 
                key={i} 
                to={tool.link}
                className="bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 hover:border-slate-500 rounded-xl p-4 text-center transition-all flex flex-col items-center justify-center gap-2 group"
              >
                <span className="text-slate-200 font-medium group-hover:text-white transition-colors">{tool.name}</span>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Frequently asked questions — visible content matches FAQ structured data */}
      <section className="py-24 relative border-t border-slate-800/50 bg-slate-900/20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-400 mb-3">Questions business owners ask</p>
            <h2 className="text-3xl md:text-5xl font-bold text-white">Digital Growth Office FAQs</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {DIGITAL_GROWTH_OFFICE_FAQS.map((faq) => (
              <article key={faq.question} className="rounded-2xl border border-slate-700 bg-slate-900/70 p-7">
                <h3 className="text-xl font-bold text-white mb-3">{faq.question}</h3>
                <p className="text-slate-300 leading-relaxed">{faq.answer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-32 relative border-t border-slate-800/50 bg-slate-950 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900/10 via-slate-950 to-slate-950 z-0"></div>
        
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-bold text-white mb-8 tracking-tight"
          >
            You Do Not Need More Disconnected Tools
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-slate-400 leading-relaxed mb-12 max-w-3xl mx-auto"
          >
            You need a clear understanding of where your business stands, a practical plan, and a connected system that helps you follow through.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/growth-conversation" className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white font-semibold px-8 py-5 rounded-xl text-lg transition-all shadow-lg hover:shadow-blue-500/25">
              Start the Growth Conversation
            </Link>
            <a 
              href="https://calendar.app.google/p6ieYanvwhixXxZ67" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 text-white font-semibold px-8 py-5 rounded-xl text-lg transition-all"
            >
              Book a Call
            </a>
          </motion.div>
        </div>
      </section>

      </main>
      <SiteFooter />
    </div>
  );
}