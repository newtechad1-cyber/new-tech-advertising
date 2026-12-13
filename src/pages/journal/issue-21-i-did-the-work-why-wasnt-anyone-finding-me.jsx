import JournalIssueView from '../JournalIssueView';
import { SEED_JOURNAL_ENTRIES } from '@/data/canonSeed';

const draft = SEED_JOURNAL_ENTRIES.find(issue => issue.slug === 'issue-21-i-did-the-work-why-wasnt-anyone-finding-me');

export default function JournalIssue21() {
  return <JournalIssueView issueSlug="issue-21-i-did-the-work-why-wasnt-anyone-finding-me" previewIssue={draft} />;
}
