import { loadInterviewBodyHtml } from '@/lib/interview-body-html';

export default function Article() {
  const html = loadInterviewBodyHtml('2026-11-30-uk-highfield-level-4-food-safety-catering-exam-questions');
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
