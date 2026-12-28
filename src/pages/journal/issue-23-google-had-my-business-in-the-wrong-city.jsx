import JournalIssueView from '../JournalIssueView';
import { SEED_JOURNAL_ENTRIES } from '@/data/canonSeed';

const draft = SEED_JOURNAL_ENTRIES.find(issue => issue.slug === 'issue-23-google-had-my-business-in-the-wrong-city');

export default function JournalIssue23() {
  return <JournalIssueView issueSlug="issue-23-google-had-my-business-in-the-wrong-city" previewIssue={draft} />;
}
