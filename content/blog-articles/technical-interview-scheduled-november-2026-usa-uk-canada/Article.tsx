import fs from 'fs';
import path from 'path';
import BlogArticleShell from '@/components/BlogArticleShell';
import BlogCountryNav from '@/components/seo-expansion/BlogCountryNav';

export default function Article() {
  const html = fs.readFileSync(
    path.join(process.cwd(), 'content/blog-articles', "technical-interview-scheduled-november-2026-usa-uk-canada", 'body.html'),
    'utf8'
  );
  return (
    <BlogArticleShell>
      <div dangerouslySetInnerHTML={{ __html: html }} />
      <BlogCountryNav variant="interview-proxy" />
    </BlogArticleShell>
  );
}
