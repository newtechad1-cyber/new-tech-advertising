import JournalSignupForm, { JOURNAL_PROMISE } from '@/components/newsletter/JournalSignupForm';

export default function NewsletterFooterSection() {
  return (
    <div className="w-full bg-[#0B1120] py-16 px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-8 md:flex-row">
        <div className="flex-1 text-center md:text-left">
          <h3 className="mb-2 text-2xl font-bold text-white">{JOURNAL_PROMISE.heading}</h3>
          <p className="text-slate-300">{JOURNAL_PROMISE.text}</p>
        </div>
        <JournalSignupForm idPrefix="ft" className="w-full md:w-auto md:min-w-[400px]" />
      </div>
    </div>
  );
}
