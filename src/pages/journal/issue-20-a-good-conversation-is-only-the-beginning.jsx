import JournalIssueView from '../JournalIssueView';
import { SEED_JOURNAL_ENTRIES } from '@/data/canonSeed';

const draft = SEED_JOURNAL_ENTRIES.find(issue => issue.slug === 'issue-20-a-good-conversation-is-only-the-beginning');

export default function JournalIssue20() {
  return <JournalIssueView issueSlug="issue-20-a-good-conversation-is-only-the-beginning" previewIssue={draft} />;
}
