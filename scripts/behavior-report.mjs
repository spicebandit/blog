#!/usr/bin/env node
/**
 * 방문자 행동 분석 (90일) — 글감 역산·운영 판단용
 *
 * 2026-12-30 실장님 지시("실제 방문자들 행동 분석해서도 예측주제 확장 검토")로 만들었다.
 * 일일 리포트(daily-stats.mjs)가 '어제 몇 명'을 보는 반면 이쪽은 '어떤 글이 오래 읽히는가'를 본다.
 *
 * 뽑는 것:
 *   1) 랜딩페이지별 세션·사용자·참여세션·참여시간·이탈률  ← 핵심. 체류로 진짜 독자를 가린다
 *   2) 유입 소스/매체별 세션·참여
 *   3) 페이지별 조회수·참여시간
 *   4) 주차별 추세
 *   5) Search Console 검색어·페이지 (노출/클릭/순위 — 순위는 났는데 클릭 0인 글을 찾는 용도)
 *
 * 쓰는 법:  node scripts/behavior-report.mjs > /tmp/behavior.json
 *   그 뒤 JSON을 읽어 해석한다. direct 세션은 봇이 많이 섞이므로 **참여세션 기준**으로 읽을 것.
 *
 * 필요한 .env 값은 daily-stats.mjs와 같다 (GA4_PROPERTY_ID · GA_SA_KEY_FILE · GSC_SITE).
 */
import { readFileSync } from 'node:fs';
import { createSign } from 'node:crypto';

const ROOT = '/Users/yuntaekim/projects/blog';
function loadEnv() {
  const raw = readFileSync(`${ROOT}/.env`, 'utf8');
  for (const line of raw.split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const eq = t.indexOf('=');
    if (eq === -1) continue;
    const k = t.slice(0, eq).trim();
    const v = t.slice(eq + 1).trim().replace(/^["']|["']$/g, '');
    if (!(k in process.env)) process.env[k] = v;
  }
}
const b64 = (s) => Buffer.from(s).toString('base64').replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');

async function token(sa) {
  const now = Math.floor(Date.now() / 1000);
  const h = b64(JSON.stringify({ alg: 'RS256', typ: 'JWT' }));
  const c = b64(JSON.stringify({
    iss: sa.client_email,
    scope: 'https://www.googleapis.com/auth/analytics.readonly https://www.googleapis.com/auth/webmasters.readonly',
    aud: 'https://oauth2.googleapis.com/token', iat: now, exp: now + 3600,
  }));
  const si = `${h}.${c}`;
  const sg = createSign('RSA-SHA256'); sg.update(si);
  const jwt = `${si}.${b64(sg.sign(sa.private_key))}`;
  const r = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: jwt }),
  });
  const d = await r.json();
  if (!d.access_token) throw new Error(JSON.stringify(d));
  return d.access_token;
}

async function ga(tok, pid, body) {
  const r = await fetch(`https://analyticsdata.googleapis.com/v1beta/properties/${pid}:runReport`, {
    method: 'POST', headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const d = await r.json();
  if (d.error) throw new Error(JSON.stringify(d.error));
  return d;
}

function rows(d) {
  return (d.rows || []).map((r) => ({
    dims: r.dimensionValues.map((v) => v.value),
    mets: r.metricValues.map((v) => v.value),
  }));
}

async function main() {
  loadEnv();
  const pid = process.env.GA4_PROPERTY_ID;
  const sa = JSON.parse(readFileSync(process.env.GA_SA_KEY_FILE.replace(/^~/, process.env.HOME), 'utf8'));
  const tok = await token(sa);
  const RANGE = [{ startDate: '90daysAgo', endDate: 'yesterday' }];

  // 1) 랜딩페이지별 행동 (세션/사용자/참여세션/평균참여시간)
  const landing = await ga(tok, pid, {
    dateRanges: RANGE,
    dimensions: [{ name: 'landingPagePlusQueryString' }],
    metrics: [
      { name: 'sessions' }, { name: 'totalUsers' },
      { name: 'engagedSessions' }, { name: 'userEngagementDuration' },
      { name: 'bounceRate' },
    ],
    orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
    limit: 40,
  });

  // 2) 유입 소스/매체별
  const src = await ga(tok, pid, {
    dateRanges: RANGE,
    dimensions: [{ name: 'sessionSource' }, { name: 'sessionMedium' }],
    metrics: [{ name: 'sessions' }, { name: 'engagedSessions' }, { name: 'userEngagementDuration' }],
    orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
    limit: 20,
  });

  // 3) 페이지별 조회수/평균참여시간 (랜딩 아닌 '읽힌' 페이지)
  const pages = await ga(tok, pid, {
    dateRanges: RANGE,
    dimensions: [{ name: 'pagePath' }],
    metrics: [{ name: 'screenPageViews' }, { name: 'userEngagementDuration' }, { name: 'sessions' }],
    orderBys: [{ metric: { metricName: 'screenPageViews' }, desc: true }],
    limit: 40,
  });

  // 4) 주차별 추세
  const weekly = await ga(tok, pid, {
    dateRanges: RANGE,
    dimensions: [{ name: 'yearWeek' }],
    metrics: [{ name: 'sessions' }, { name: 'totalUsers' }, { name: 'screenPageViews' }],
    orderBys: [{ dimension: { dimensionName: 'yearWeek' } }],
    limit: 20,
  });

  // 5) GSC 검색어 (90일)
  const end = new Date(Date.now() - 2 * 864e5).toISOString().slice(0, 10);
  const start = new Date(Date.now() - 92 * 864e5).toISOString().slice(0, 10);
  const site = process.env.GSC_SITE || 'sc-domain:baseload.co.kr';
  const gscRes = await fetch(
    `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
    {
      method: 'POST', headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ startDate: start, endDate: end, dimensions: ['query'], rowLimit: 60 }),
    },
  );
  const gsc = await gscRes.json();

  const gscPageRes = await fetch(
    `https://searchconsole.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`,
    {
      method: 'POST', headers: { Authorization: `Bearer ${tok}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ startDate: start, endDate: end, dimensions: ['page'], rowLimit: 40 }),
    },
  );
  const gscPage = await gscPageRes.json();

  const out = {
    window: { ga: '90daysAgo~yesterday', gsc: `${start}~${end}` },
    landing: rows(landing), src: rows(src), pages: rows(pages), weekly: rows(weekly),
    gscQueries: gsc.rows || gsc, gscPages: gscPage.rows || gscPage,
  };
  console.log(JSON.stringify(out, null, 1));
}
main().catch((e) => { console.error('ERR', e.message); process.exit(1); });
