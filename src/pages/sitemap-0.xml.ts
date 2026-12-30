import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { NAV_CATEGORY_SLUGS, isNoindexCategory } from '../lib/categories';

function toDate(d: Date): string {
  return d.toISOString().split('T')[0];
}

// XML 본문에서 위험한 문자를 이스케이프(loc에 &가 그대로 들어가면 XML이 깨진다)
function xmlEscape(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function entry(loc: string, lastmod: string, changefreq: string, priority: string) {
  return `  <url>
    <loc>${xmlEscape(loc)}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`;
}

export const GET: APIRoute = async ({ site }) => {
  const base = (site?.href ?? 'https://www.baseload.co.kr/').replace(/\/$/, '');
  const buildDate = toDate(new Date());

  // 영문판(blog-en)은 사이트맵에 넣지 않는다 — 아래 '영문 제외' 주석 참조.
  const koPosts = await getCollection(
    'blog',
    ({ data }) => !data.draft && !data.noindex && !isNoindexCategory(data.category),
  );

  const entries: string[] = [];

  // Homepage
  entries.push(entry(`${base}/`, buildDate, 'daily', '1.0'));

  // Korean blog posts — lastmod = updatedDate ?? pubDate
  for (const post of koPosts) {
    const lastmod = toDate(post.data.updatedDate ?? post.data.pubDate);
    entries.push(entry(`${base}/blog/${post.id}/`, lastmod, 'weekly', '0.8'));
  }

  // ★ 영문 제외 (2026-12-30 실장님 승인) — 크롤 예산을 한글 글에 몰아주기 위함.
  //
  // 왜: 같은 날 점검에서 12월 발행 26편 중 구글 색인이 4편뿐이었다. 기술 결함은 없었다
  // (HTTP 200·canonical 정확·robots 허용·사이트맵 오류 0·구글이 12/29에 다운로드).
  // 구글이 URL을 알면서 크롤을 안 오는 '크롤 수요' 문제였다. 그런데 사이트맵 233개 중
  // 73개(31%)가 영문이었고, 영문은 GA4에서 /en/ 상위 랜딩 8개가 이탈률 0.90~1.00·
  // 세션당 체류 0~20초 — 사람이 없는 트래픽이었다. 그 31%를 걷어 한글 글로 돌린다.
  //
  // 중요: **영문 글을 삭제하거나 noindex 처리한 것이 아니다.** 페이지는 그대로 살아 있고
  // 이미 색인된 것도 유지된다. 사이트맵으로 '새로 제출하지 않을' 뿐이다.
  // 되돌리려면 이 블록을 getCollection('blog-en', …) 루프로 복원하면 된다.

  // Category listing pages — GNB에서 내린 카테고리는 사이트맵에도 넣지 않는다
  // (글 수가 적은 섹션을 주요 분류로 제출하지 않기 위함. 글 자체는 그대로 색인된다.)
  for (const cat of NAV_CATEGORY_SLUGS) {
    if (isNoindexCategory(cat)) continue; // 색인 제외 카테고리는 목록 페이지도 제출하지 않는다
    entries.push(entry(`${base}/category/${cat}/`, buildDate, 'daily', '0.6'));
  }

  // 정적 정보·정책 페이지 (신뢰 페이지 — 소개·연락처·개인정보처리방침·이용약관)
  for (const p of ['about', 'contact', 'privacy', 'terms']) {
    entries.push(entry(`${base}/${p}/`, buildDate, 'monthly', '0.5'));
  }

  // 영문판 홈·소개도 위와 같은 이유로 제외한다 (2026-12-30).

  // 태그 페이지·페이지네이션은 noindex 처리했으므로 sitemap에서 제외한다.
  // (태그 263개 같은 얇은 자동생성 페이지가 sitemap을 뒤덮으면 '가치 낮은 콘텐츠' 판정에 불리)

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
