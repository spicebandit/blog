---
title: "Korea's \"AI for All\" Broke 10 Minutes In. Here's Why."
description: "Modu-ui AI launched December 15 and hit access errors and answer delays within ten minutes. Here is the minute-by-minute record, the workaround channels, and the capacity math behind it — 512 GPUs against a 15-million-user target."
pubDate: 2026-12-16T05:22:43+09:00
category: ai
tags: ["Modu-ui AI", "Korea AI policy", "GPU capacity", "rate limiting"]
lang: en
koSlug: 2026-12-16-modu-ai-error-access-delay-first-day
---

**Short answer: the errors people hit on the morning of December 15 were congestion, not a crash, and they were gone by that afternoon.** If the service still won't respond for you, it's one of four things — your identity-verification text is late, a specific feature like search is rate-limited, answer generation is backed up, or the web front end won't load at all. Each one calls for something different. And none of this was a surprise. The three services received a combined **512 GPUs** from the government this year. The same three services are each targeting **5 million monthly active users**.

| Question | One-line answer |
|------|---------|
| Is it erroring right now? | **No.** All three providers stumbled in sequence between 10:10 and 11:30 a.m. on Dec 15, and all were stable by that afternoon |
| Why did it break? | Not a server failure — a **traffic surge**. Kakao called it "a temporary flood of search volume" |
| What do I do when it fails? | **Switch channels.** Each service has multiple entrances — app, phone, SMS, KakaoTalk, TV — and they congest differently |

*Sources: [Jaekyung Ilbo (2026-12-15)](https://news.jkn.co.kr/post/1168007), [AI Times (2026-12-15)](https://www.aitimes.com/news/articleView.html?idxno=218468), [Maeil Ilbo (2026-12-15)](https://www.m-i.kr/news/articleView.html?idxno=2031304)*

![A focused team of customer service representatives working on computers and answering calls in an office](https://images.pexels.com/photos/7658369/pexels-photo-7658369.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940)
*Photo by [Pavel Danilyuk](https://www.pexels.com/@pavel-danilyuk) on [Pexels](https://www.pexels.com/photo/a-man-with-headphones-sitting-at-a-desk-with-computer-writing-on-a-notebook-7658369/)*

## What actually happened on day one — minute by minute

Short answer: **the trouble started about ten minutes after launch, spread to all three services within twenty-five minutes, and cleared for two of them by 10:30 a.m. The third took until the afternoon.** The three didn't fail simultaneously — they failed in sequence. But the gaps were fifteen minutes, which is the part that matters.

<figure role="img" aria-label="Timeline of Modu-ui AI launch day service disruptions, from the 10 a.m. launch to afternoon recovery">
<svg viewBox="0 0 680 205" width="100%" height="auto" style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px" xmlns="http://www.w3.org/2000/svg">
<text x="20" y="30" font-size="16" font-weight="bold" fill="#23201D">All three buckled within 25 minutes of launch</text>
<line x1="40" y1="100" x2="655" y2="100" stroke="#E5DECF" stroke-width="3"/>
<!-- 10:00 launch -->
<circle cx="50" cy="100" r="7" fill="#1B4F8A"/>
<text x="50" y="78" font-size="13" font-weight="bold" fill="#23201D" text-anchor="middle">10:00</text>
<text x="50" y="128" font-size="12.5" fill="#23201D" text-anchor="middle">Launch</text>
<!-- 10:10 A.dot All -->
<circle cx="150" cy="100" r="7" fill="#4E7FA8"/>
<text x="150" y="78" font-size="13" font-weight="bold" fill="#23201D" text-anchor="middle">10:10</text>
<text x="150" y="152" font-size="12.5" fill="#23201D" text-anchor="middle">A.dot All: 500 error</text>
<!-- 10:20 KT -->
<circle cx="265" cy="100" r="7" fill="#4E7FA8"/>
<text x="265" y="78" font-size="13" font-weight="bold" fill="#23201D" text-anchor="middle">10:20</text>
<text x="265" y="128" font-size="12.5" fill="#23201D" text-anchor="middle">KT: answer failures</text>
<!-- 10:25 Kakao -->
<circle cx="370" cy="100" r="7" fill="#4E7FA8"/>
<text x="370" y="78" font-size="13" font-weight="bold" fill="#23201D" text-anchor="middle">10:25</text>
<text x="370" y="152" font-size="12.5" fill="#23201D" text-anchor="middle">Kakao: search capped</text>
<!-- 10:30 recovery -->
<circle cx="470" cy="100" r="7" fill="#1B4F8A"/>
<text x="470" y="78" font-size="13" font-weight="bold" fill="#23201D" text-anchor="middle">10:30</text>
<text x="470" y="128" font-size="12.5" fill="#23201D" text-anchor="middle">KT &amp; Kakao restored</text>
<!-- 11:30 still slow -->
<circle cx="565" cy="100" r="7" fill="#A8BDD2"/>
<text x="565" y="78" font-size="13" font-weight="bold" fill="#23201D" text-anchor="middle">11:30</text>
<text x="565" y="152" font-size="12.5" fill="#23201D" text-anchor="middle">A.dot All still lagging</text>
<!-- afternoon -->
<circle cx="648" cy="100" r="7" fill="#1B4F8A"/>
<text x="645" y="78" font-size="13" font-weight="bold" fill="#23201D" text-anchor="middle">p.m.</text>
<text x="638" y="128" font-size="12.5" fill="#23201D" text-anchor="middle">All stable</text>
</svg>
<figcaption>Times compiled from Jaekyung Ilbo, NewDaily and Maeil Ilbo reporting. The three failed at fifteen-minute intervals, and the one that broke first took longest to recover.</figcaption>
</figure>

Laid out chronologically: all three services opened at 10:00 a.m. sharp. **The first to buckle was SK Telecom's A.dot All.** Roughly ten minutes after opening, its website and mobile app started throwing access errors ([NewDaily](https://biz.newdaily.co.kr/site/data/html/2026/12/15/2026121550285.html)), with the app returning HTTP 500 alongside "Something went wrong for a moment." Ten minutes later, at 10:20, KT's Eeum Cube began failing to generate answers and slowing on connections. Five minutes after that, the search function in Kakao's TalkTalk Doctor got capped. Both of those were back to normal at 10:30 ([Jaekyung Ilbo](https://news.jkn.co.kr/post/1168007)).

A.dot All dragged on longer. Around 11:00 it was repeatedly showing "Your internet connection is unstable" ([Maeil Ilbo](https://www.m-i.kr/news/articleView.html?idxno=2031304)), and at 11:30 answers were still taking more than ten seconds to generate ([Jaekyung Ilbo](https://news.jkn.co.kr/post/1167580)). An SK Telecom representative said the service was "getting somewhat overloaded or delayed as traffic piled in, and we're addressing it right away." Its flagship feature — having the AI place a phone call on your behalf — reportedly failed outright because the system connection dropped ([Segye Ilbo](https://www.segye.com/newsView/20261215516248)). All three settled down over the afternoon.

Users described something rougher than the coverage suggests. One person quoted by AI Times wrote that "the second ten o'clock hit, all three websites were either blank pages or error screens," and others complained of identity-verification texts that never arrived after thirty minutes ([AI Times](https://www.aitimes.com/news/articleView.html?idxno=218468)).

## Four different failures hide behind "it doesn't work"

Short answer: **"it's broken" covers four distinct faults, and each one has a different fix.** Sorting day-one reports by symptom:

| Symptom | Actual cause | What to do |
|------|----------|------|
| Screen loads but questions error out | Inference server congestion (answer queue) | Retry in a minute or two. Start with short questions |
| Only search and lookups fail | **Deliberate throttling.** TalkTalk Doctor itself replied that "the search tool has temporarily hit a usage limit," and press reports attributed it to protective measures against concentrated search requests | Rephrase without needing search, or wait |
| Verification text never arrives | Identity-check traffic backlog | Don't hammer resend. It pushes you further back in the queue |
| Blank page or HTTP 500 | Web/app front-end overload | **Switch channels** — phone, SMS, KakaoTalk, TV |

*Sources: [NewsPrime (2026-12-15)](https://www.newsprime.co.kr/news/article/?no=759343), [Jaekyung Ilbo (2026-12-15)](https://news.jkn.co.kr/post/1167580)*

The second row is the most important line in this article. What the press called a "protective measure" is not a malfunction. It is a design: when requests exceed a threshold, the system locks a feature itself to keep the whole thing from collapsing — what engineers call rate limiting. Which means **most people who saw an error screen on day one weren't looking at a broken server. They were looking at a quota.** Breakage gets fixed; quotas only lift when capacity grows. That distinction changes the answer to "when will this be stable?"

Rationing demand by quota is hardly new to Korean public services. On March 9, 2020, with mask supply far behind demand, the government introduced a five-day rotation that assigned purchase days by the last digit of your birth year — Mondays for 1 and 6, Tuesdays for 2 and 7 — capping each person at two masks a week, with pharmacies running a duplicate-purchase check system to stop anyone buying twice ([Kpanews](http://www.kpanews.co.kr/news/articleView.html?idxno=211499)). Two months later, online applications for emergency disaster relief payments borrowed the same mechanism, taking applications by birth-year weekday for the first week starting May 11 and lifting the restriction once traffic had dispersed ([KTV](https://m.ktv.go.kr/content/view?content_id=599728)). Six years ago the entity imposing the limit was the government and the criterion was your birth year. This time the entity is a server and the criterion is requests per second. **The actor and the yardstick changed; the structure — queue people when supply sits below demand — did not.**

## Workaround channels, service by service

Short answer: **each service has several entrances, and they congest at different rates.** "Modu-ui AI" is not one app; it is three services from three providers, and each splits across phone, SMS, messenger, TV and web. That's why the phone line can be fine at the exact moment the website returns a blank page.

| Service | Provider | Entrances | Notes |
|--------|--------|------|------|
| A.dot All | SK Telecom | **Call 1532-1000**, SMS, mobile app | No install or signup — just dial. Issues 79 types of public certificates; handles KTX rail lookup, booking, payment and ticketing |
| TalkTalk Doctor | Kakao | **KakaoTalk** (More menu), PC app, mobile web | No install. Certificates and national pension lookups inside the chat window; KTX lookup and booking |
| Eeum Cube | KT | **Call 100**, Genie TV, Daum portal, app | The only one with a TV channel. KTX lookup only, for now |

*Sources: [Wikitree (2026-12-15)](https://www.wikitree.co.kr/articles/1183186), [Ministry of Science and ICT](https://www.msit.go.kr/bbs/view.do?sCode=user&bbsSeqNo=94&nttSeqNo=3188032)*

The practical combinations look like this. When web and app are jammed, go to the voice channels (1532-1000, or 100). Voice traffic behaves differently and is less likely to be blocked at the same moment as the web. Conversely, anything requiring identity verification — certificate issuance especially — is better attempted outside the post-launch, lunchtime and after-work peaks when authentication traffic clusters. Note too that verification has to be done by the user personally; a grown child can't tap through it on a parent's behalf, which was itself a source of day-one confusion.

## This isn't a bug, it's capacity: 512 GPUs against 15 million users

Short answer: **the day-one delays look less like an operational mistake than the predictable result of a thin compute allocation.** [Two weeks ago, writing up the launch schedule](/blog/2026-12-02-modu-ai-launch-when-december-15-free/), this blog said that "whether responses lag in the first week is this design's first report card." The report card came back in the first ten minutes.

Here are the numbers. The government supplied the three consortia a combined **512 Nvidia B200 GPUs** in kind this year — reportedly 256 to Kakao and 128 each to SK Telecom and KT ([Dailian](https://www.dailian.co.kr/news/view/1691285/)). During the solicitation phase, one report converted Allganize's real-world H100 benchmark to a 256-card B200 configuration and estimated a concurrent-request ceiling of **at most 14,000**, relaying industry criticism that this was "nowhere near enough for a nationwide service" ([Ajunews, 2026-08-03](https://www.ajunews.com/view/20260803144844209)).

Meanwhile the three consortia have each set targets of **5 million MAU this year and more than 10 million next year** ([News1, 2026-12-07](https://www.news1.kr/it-science/internet-platform/6376925), [Seoul Economic Daily](https://www.sedaily.com/article/20087247)). Combined: 15 million this year, 30 million next.

The two figures measure different things. MAU counts people who used the service at least once in a month; a concurrency ceiling counts requests arriving in the same instant. Dividing one by the other isn't a rigorous comparison. As a rough sense of scale, though, it works. Scaling that estimate proportionally to 512 cards puts the three-company concurrent ceiling somewhere around 28,000 — roughly **0.2%** of the 15-million target. Put differently, you only need two-tenths of one percent of your target users asking a question at the same moment to reach the estimated ceiling. And 10:00 a.m. on launch day, the hour every news outlet announced the opening, was precisely the moment most likely to deliver that 0.2% all at once.

It's worth noting that the government has twice reached for dispersion as the fix for congestion: birth-year weekday rotation in 2020, and finer age brackets for vaccine reservations in 2021. For the third nationwide service to open its doors at a single moment, that tool went unused. Whether staggered regional or age-based openings were ever considered has not been disclosed.

This kind of capacity arithmetic isn't new either. On the night of July 19, 2021, when vaccine reservations opened for 53- and 54-year-olds, the booking site seized up. The vaccination task force's own servers could handle roughly 300,000 concurrent connections; **more than thirty times** that arrived ([Kyunghyang Shinmun](https://www.khan.co.kr/article/202107201740001)), and some users saw a notice telling them to wait 8,673 minutes — about 144 hours ([Financial News](https://www.fnnews.com/news/202107231525183610)). The government suspended reservations for a time, bolted on cloud servers, and then sliced the age brackets more finely to spread the load. The diagnosis at the time was structural: they hadn't used elastically scalable cloud infrastructure. **Five years on, Modu-ui AI sits where that diagnosis doesn't quite apply.** The resource that has to grow is not web servers but GPUs. You can rent a web server in hours if you have the money; a B200 still takes time to arrive after the budget clears and the contract is signed. If the 2021 bottleneck was inflexible architecture, the 2026 bottleneck is a procurement calendar.

<figure role="img" aria-label="Comparison of growth multiples for Modu-ui AI GPU procurement versus stated user targets — 3.9x for GPUs, 2x for combined MAU">
<svg viewBox="0 0 680 260" width="100%" height="auto" style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px" xmlns="http://www.w3.org/2000/svg">
<text x="20" y="30" font-size="16" font-weight="bold" fill="#23201D">Next year, hardware grows faster than the target</text>
<text x="20" y="52" font-size="12.5" fill="#8A8378">Year-over-year growth multiple — GPUs 3.9x vs stated combined MAU target 2.0x</text>
<line x1="150" y1="210" x2="650" y2="210" stroke="#E5DECF" stroke-width="2"/>
<!-- GPU bar -->
<text x="20" y="100" font-size="13" fill="#23201D">GPU count</text>
<text x="20" y="117" font-size="12" fill="#8A8378">512 → about 2,000</text>
<rect x="150" y="82" width="390" height="42" fill="#1B4F8A"/>
<text x="528" y="109" font-size="14" font-weight="bold" fill="#FAF6EE" text-anchor="end">3.9x</text>
<!-- MAU bar -->
<text x="20" y="168" font-size="13" fill="#23201D">MAU target</text>
<text x="20" y="185" font-size="12" fill="#8A8378">15M → 30M</text>
<rect x="150" y="150" width="200" height="42" fill="#A8BDD2"/>
<text x="338" y="177" font-size="14" font-weight="bold" fill="#23201D" text-anchor="end">2.0x</text>
<!-- ticks -->
<text x="150" y="230" font-size="12" fill="#8A8378">0x</text>
<text x="350" y="230" font-size="12" fill="#8A8378">2x</text>
<text x="540" y="230" font-size="12" fill="#8A8378">4x</text>
<text x="20" y="248" font-size="12" fill="#8A8378">The 2,000 figure is the scale implied by the 170 billion won lease line in the 2027 budget bill.</text>
</svg>
<figcaption>Hardware procurement (3.9x) grows faster than the stated user target (2.0x). KT has separately said it is building for 20 million users in 2027, so the combined target multiple may be higher — and this chart assumes the 2027 budget bill passes the National Assembly and the leases are actually executed.</figcaption>
</figure>

The chart isn't a pessimistic reading. The Ministry of Science and ICT has newly allocated roughly 250 billion won in the 2027 budget bill for "universal access support for the nationwide AI service," of which 170 billion won is GPU lease cost — a scale corresponding to about 2,000 B200s ([TheElec](https://www.thelec.kr/news/articleView.html?idxno=61834)). That is close to four times this year's 512 in-kind cards. **Hardware is growing faster than the target.** Which means the answer to "when does this get stable" hangs on a budget calendar rather than on engineering. The moment the approved appropriation is executed and leased GPUs arrive is the inflection point for perceived speed.

![a rack of servers in a server room](https://images.unsplash.com/photo-1695668548342-c0c1ad479aee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NzQ5NjZ8MHwxfHNlYXJjaHwxfHxzZXJ2ZXIlMjByb29tfGVufDF8MHx8fDE3OTczNjUyNTd8MA&ixlib=rb-4.1.0&q=80&w=1080)
*Photo by [Kevin Ache](https://unsplash.com/@kevinache?utm_source=spice-bandit-blog&utm_medium=referral) on [Unsplash](https://unsplash.com/photos/a-rack-of-servers-in-a-server-room-2JJ3wBHu4_0?utm_source=spice-bandit-blog&utm_medium=referral)*

Worth adding: the bottleneck here is not the power grid. A single B200 draws about 1 kW, so running all 512 — servers and cooling included — lands around 1 MW, one-tenth of the [9.9 MW threshold data centers in the capital region use to stay below grid-impact assessment](/blog/2026-11-30-grid-impact-assessment-75-datacenter-9mw/). The ceiling on this service is chip procurement, not transmission lines.

That said, the original form of "shed part of the load to protect the whole" comes from the power sector. On September 15, 2011, with generating capacity reduced by scheduled maintenance and demand spiking as the afternoon heated up, Korea cut power region by region in 30-to-60-minute rotations from 3:11 p.m. to 7:56 p.m. As of 6:30 p.m. roughly 1.62 million households were dark ([Etoday](https://www.etoday.co.kr/news/view/479749)). Rolling blackouts were not a malfunction; they were the grid deliberately dropping load to avoid a wide-area collapse — the same logic as TalkTalk Doctor locking its search function. **What differs is recovery speed. Power comes back the same evening once the generators spin up. Compute capacity comes back when the chips arrive.**

## The number the government didn't publish on day one

Short answer: **no first-day user count was released.** Not one article covering the disruptions carried a figure for users, peak concurrency, or how many people were affected. The providers' explanations stayed qualitative: "a temporary surge in connections right after launch, given the high level of interest" (KT), "a temporary flood of search volume" (Kakao), "getting somewhat overloaded or delayed as traffic piled in" (SK Telecom).

That matters for a simple reason. Without numbers you cannot separate "capacity was short" from "demand exceeded forecasts," and therefore cannot judge whether next year's 2,000 cards are adequate or excessive. For a service funded out of public money, day-one peak concurrency ought to be the primary input to budget deliberations.

There's a close precedent for doing better. In March 2020, at the height of the mask shortage, the government's second move was not to increase supply but to open the data. Once the Health Insurance Review and Assessment Service handed over pharmacy-level inventory and it was released as an open API, roughly 100 mask-availability services built by civic developers and companies appeared within five days of the March 11 launch ([Korea.kr](https://www.korea.kr/news/policyNewsView.do?newsId=148875968)). Not a single additional mask existed, but publishing "how many are left, and where" dispersed the queues. **What Modu-ui AI is withholding now is the same category of number.** Show people current wait times and peak hours and they will move themselves. Adding capacity costs money; publishing congestion data costs nothing.

Prime Minister Han Seong-sook, at a cabinet meeting at the Government Complex Seoul the same day, called the launch "a first step toward securing the Republic of Korea's AI sovereignty and moving to an AI basic society," and instructed the Ministry of Science and ICT and the Personal Information Protection Commission to "carefully review the accuracy of answers, the stability of access, and privacy protection, and promptly remedy any shortcomings" ([News1](https://www.news1.kr/politics/president/6387111), [Etoday](https://www.etoday.co.kr/news/view/2660983)). A review was ordered; the review's findings should contain numbers.

## So when does it stabilize? Three things to watch

Short answer: **it's already normal right now. The next pressure point comes when features expand.**

First, **as administrative integrations switch on in stages.** The government says it is pursuing 46 initiatives with 27 institutions including central ministries and local governments, connecting 31 services this year and 15 next across four domains — daily life, livelihood, safety and administration. Features that call external systems, like certificate issuance and pension lookups, are far heavier than chatbot replies. Every expansion risks reproducing the same class of bottleneck.

Second, **when voice channels widen.** TalkTalk Doctor's phone access is expected to open in February. Voice costs more compute than text. The paradox facing this service next is that its most accessible channel is also its most expensive one.

Third, **whether 5 million MAU each actually materializes.** Day-one verdicts split. Some praised the low barrier and the speed of public document issuance — "no stuttering so far" — and reported walking their parents through it; others shrugged that they "can't tell what's different from a government website chatbot," or that it "feels like using ChatGPT from a year ago." Paradoxically, **if the MAU targets go unmet, the capacity problem solves itself.** Day one's error screens are at least evidence the service captured attention.

Step back and Korea's "entire nation logs on at once" failures haven't repeated in place — they've descended a layer at a time. In 2011 the wall was a power plant; in 2020, a pharmacy counter; in 2021, a web server; in 2026, a GPU. The higher the layer, the faster the fix — pharmacy queues were dispersed with a weekday rotation, web servers with cloud capacity. Semiconductors answer to neither.

So, to summarize. The error message on the morning of December 15 was not a signal that a server had broken. It was **a record of the moment supply failed to keep up with demand.** Just as the substance behind "free" in a nationwide free service is public money, the substance behind "slow" is a hardware count. Next time you see that error screen, switch channels instead of hammering refresh — and if that still fails, understand that it's neither your fault nor the server's. It's the number 512.

## Sources

- [Jaekyung Ilbo — Modu-ui AI day one: KT and Kakao restored within 30 minutes (2026-12-15)](https://news.jkn.co.kr/post/1168007)
- [Jaekyung Ilbo — Eeum Cube and A.dot All errors: access delays on launch day (2026-12-15)](https://news.jkn.co.kr/post/1167580)
- [NewDaily — Access errors on Modu-ui AI's first day (2026-12-15)](https://biz.newdaily.co.kr/site/data/html/2026/12/15/2026121550285.html)
- [NewsPrime — Modu-ui AI overloaded on day one (2026-12-15)](https://www.newsprime.co.kr/news/article/?no=759343)
- [AI Times — Modu-ui AI recovers from day-one errors; user reviews split (2026-12-15)](https://www.aitimes.com/news/articleView.html?idxno=218468)
- [Maeil Ilbo — Three Modu-ui AI services launch; temporary errors from traffic surge (2026-12-15)](https://www.m-i.kr/news/articleView.html?idxno=2031304)
- [Segye Ilbo — Access errors and answer delays as users pile in (2026-12-15)](https://www.segye.com/newsView/20261215516248)
- [News1 — PM Han: "Modu-ui AI launches today, a first step toward AI sovereignty" (2026-12-15)](https://www.news1.kr/politics/president/6387111)
- [News1 — Modu-ui AI arrives in eight days, taking on ChatGPT and Pickle (2026-12-07)](https://www.news1.kr/it-science/internet-platform/6376925)
- [Wikitree — Free from the 15th: KTX booking on SKT and Kakao, lookup only on KT (2026-12-15)](https://www.wikitree.co.kr/articles/1183186)
- [Ajunews — Free nationwide Modu-ui AI: 256-card GPU units "nowhere near enough" (2026-08-03)](https://www.ajunews.com/view/20260803144844209)
- [TheElec — MSIT's 2027 budget bill: new line item for the nationwide AI service](https://www.thelec.kr/news/articleView.html?idxno=61834)
- [Ministry of Science and ICT — Nationwide AI service name confirmed as "Modu-ui AI"](https://www.msit.go.kr/bbs/view.do?sCode=user&bbsSeqNo=94&nttSeqNo=3188032)
- [Kyunghyang Shinmun — Vaccine booking meltdown: over 30x the handleable load (2021-07-20)](https://www.khan.co.kr/article/202107201740001)
- [Korea.kr — How civic developers turned public mask data into apps](https://www.korea.kr/news/policyNewsView.do?newsId=148875968)
