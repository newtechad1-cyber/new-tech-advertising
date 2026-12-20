import JournalIssueView from '../JournalIssueView';
import { SEED_JOURNAL_ENTRIES } from '@/data/canonSeed';

const draft = SEED_JOURNAL_ENTRIES.find(issue => issue.slug === 'issue-22-google-was-looking-at-the-wrong-page');

export default function JournalIssue22() {
  return <JournalIssueView issueSlug="issue-22-google-was-looking-at-the-wrong-page" previewIssue={draft} />;
}
