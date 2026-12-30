---
title: "Korea's 80% Domestic-Model Rule, and Why the NYT Called It a Warning"
description: "Korea's national AI service must route 80% of queries through Korean models. That number was priced by 18 days in June, when Anthropic's top models went dark. Here's what the rule buys — and what it can't."
pubDate: 2026-12-31T05:34:25+09:00
category: ai
tags: ["Modu AI", "AI sovereignty", "open weights", "sovereign AI"]
lang: en
koSlug: modu-ai-80-percent-domestic-model-nyt-warning
---

On December 23, The New York Times ran an opinion piece titled "South Korea's AI Warning to the U.S.," written by Anatoly Motkin, president of StrategEast, a nonprofit that helps emerging economies build digital ecosystems. What caught his eye was not the performance of Korea's "AI for Everyone" service but **a single line of regulation**: at least 80% of queries must be handled by Korean-built models. Motkin called the program "the first major state-led attempt to treat advanced AI as public infrastructure, like roads" — and, in the same breath, a warning light blinking on America's AI strategy.

Here is the conclusion up front. **The 80% figure is not a statement of confidence in Korean model quality. It is the price tag on getting cut off once, in June.** And what that price actually bought is not sovereignty but a demand chain among Korean model vendors. The two overlap. They are not the same thing.

| Question | Short answer |
|------|---------|
| What does the 80% rule say | **At least 50%** from the operator's own foundation model + **at least 30%** from other Korean companies' models. Foreign models capped at 20% — and **those costs are excluded from government support** |
| Why 80% | Not a performance threshold but an **access-risk diversification** design. The 18-day Anthropic blackout in June was the direct trigger |
| Why did the NYT call it a warning | Because "the race for global AI hegemony may hinge not on which model is more advanced, but on **which model is more widely used**" — and even a close U.S. ally put its own models first |

*Sources: [News1 (2026-12-24)](https://www.news1.kr/it-science/internet-platform/6397715), [Electronic Times (2026-07-21)](https://www.etnews.com/20260721000266), [Segye Ilbo (2026-12-24)](https://www.segye.com/newsView/20261224512194)*

![The American flag waves proudly against a backdrop of blue sky, symbolizing freedom and patriotism.](https://images.pexels.com/photos/15084219/pexels-photo-15084219.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940)
*Photo by [Connor Scott McManus](https://www.pexels.com/@connorscottmcmanus) on [Pexels](https://www.pexels.com/photo/american-flag-on-a-pole-15084219/)*

## The 80% rule is a diversification mandate, not a quality claim

Start with what the number actually is. It is not an argument that Korean models beat foreign ones. It is **a portfolio rule**, and the Ministry of Science and ICT split it into two layers when it opened the tender in July.

<figure role="img" aria-label="Structure of the 80% domestic model requirement — at least 50% own foundation model, at least 30% other Korean models, foreign models capped at 20%">
<svg viewBox="0 0 680 210" width="100%" height="auto" style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px" xmlns="http://www.w3.org/2000/svg">
<text x="24" y="32" font-size="17" font-weight="bold" fill="#23201D">80% is not one block — a 50 + 30 double floor</text>
<rect x="40" y="56" width="300" height="48" fill="#1B4F8A"/>
<rect x="340" y="56" width="180" height="48" fill="#4E7FA8"/>
<rect x="520" y="56" width="120" height="48" fill="#A8BDD2"/>
<text x="190" y="78" font-size="13.5" fill="#FAF6EE" text-anchor="middle" font-weight="bold">Own foundation model</text>
<text x="190" y="96" font-size="13.5" fill="#FAF6EE" text-anchor="middle">50% or more (floor)</text>
<text x="430" y="78" font-size="12.5" fill="#FAF6EE" text-anchor="middle" font-weight="bold">Other Korean models</text>
<text x="430" y="96" font-size="12.5" fill="#FAF6EE" text-anchor="middle">30% or more (floor)</text>
<text x="580" y="78" font-size="13" fill="#23201D" text-anchor="middle" font-weight="bold">Foreign</text>
<text x="580" y="96" font-size="13" fill="#23201D" text-anchor="middle">20% or less (cap)</text>
<line x1="40" y1="112" x2="640" y2="112" stroke="#E5DECF" stroke-width="2"/>
<text x="40" y="132" font-size="12.5" fill="#8A8378">0%</text>
<text x="340" y="132" font-size="12.5" fill="#8A8378" text-anchor="middle">50%</text>
<text x="520" y="132" font-size="12.5" fill="#8A8378" text-anchor="middle">80%</text>
<text x="640" y="132" font-size="12.5" fill="#8A8378" text-anchor="end">100%</text>
<text x="40" y="164" font-size="13" fill="#23201D">The foreign slice is limited to functions Korean models cannot deliver,</text>
<text x="40" y="184" font-size="13" fill="#23201D" font-weight="bold">and its cost is excluded from government support.</text>
<text x="40" y="202" font-size="12.5" fill="#8A8378">Because these are floors, the real mix can tilt further toward Korean models.</text>
</svg>
<figcaption>50% and 30% are floors; 20% is a ceiling. So 70% own + 30% other + 0% foreign also satisfies the rule — and that is roughly what happened. (Sources: MSIT tender terms, as reported by Electronic Times and iNews24)</figcaption>
</figure>

The number worth staring at is the 30% in the middle. An operator cannot fill all 80% with its own model. SK Telecom cannot run the service on its own A.X alone; it has to **buy somebody else's Korean model** — Upstage's Solar, LG AI Research's EXAONE. What the government really purchased here is not a "domestic share" but **a demand chain among Korean model vendors.** The long-standing bottleneck in Korea's AI ecosystem has been that you can build a model and still have nowhere to sell it. A nationwide consumer service became that sales channel. (I covered [which models went into which service](/en/blog/2026-12-02-modu-ai-launch-when-december-15-free/) just before launch.)

The 20% foreign allowance also carries a penalty. You may use it, but **the cost comes out of your own pocket** — government support does not cover it ([Electronic Times](https://www.etnews.com/20260721000266)). A ministry official put it more bluntly: choosing a foreign model and forfeiting government support, when a Korean model would do the job, is not permitted.

The result showed up on launch day. **Across all three services, the LLM mix was 0% foreign, 100% Korean** ([iNews24 exclusive, 2026-12-24](http://www.inews24.com/view/9991871)). SKT runs A.X-K2 plus Upstage's Solar; KT runs Solar Pro 4, Motif3, Mi:dm K300 PRO and Luxia 4 31B; Kakao runs Kanana and EXAONE. The 20% foreign slot sits empty. The ceiling, in practice, was pushed down well below itself — a fact that matters again later.

## June 12: an 18-day blackout wrote this rule

Why did "diversify access" become policy? Motkin points to a specific event. **On June 12, 2026, the U.S. Commerce Department issued export-control guidance ordering that all foreign nationals be cut off from Anthropic's newest models, Claude Mythos 5 and Claude Fable 5.** Mythos 5 was the model whose expert-level vulnerability discovery had rattled the security industry; Fable 5 was the consumer version with safety guardrails layered on top.

Anthropic had no way to identify user nationality. Unable to block only foreigners, **it cut off American users too** ([Hankook Ilbo](https://www.hankookilbo.com/news/article/A2026061415510003391)). In Korea, Fable 5 became unusable three days after it went public. KISA, Samsung Electronics, SK hynix and SK Telecom — all reported to have just secured access through a security consortium — were no exception. Press reports tied the guidance to suspicions that a Korean carrier with alleged China links had obtained Mythos 5 access ([Money Today](https://www.mt.co.kr/world/2026/06/16/2026061619141349997)); all three Korean carriers denied any connection. (I wrote up [how that episode unfolded](/blog/2026-06-14-us-ai-model-export-control-fable5/) at the time — Korean only.)

The restriction was **lifted on June 30**, 18 days later ([Korea Economic Daily](https://www.hankyung.com/article/2026070183547)). Fable 5 came back worldwide the next day. Mythos 5, however, remained limited to U.S.-based institutions with federal approval — [the gate did not fully reopen](/en/blog/2026-06-30-anthropic-mythos-export-control/). Technically, a short incident. Politically, the 18 days are beside the point. What matters is that **it happened at all.**

### What was unprecedented wasn't service-level control — it was the resolution

One piece of overstatement needs clearing away here. "Export controls" conjure machine tools, lithography scanners, high-end chips. But software was in scope from the beginning. The Wassenaar Arrangement — approved by 33 founding states in July 1996 and operational that September — titled its list "Goods **and Technologies**," and Category 5–Part 2, "Information Security," put software itself under control. The December 2013 plenary added "intrusion software" on top ([Wassenaar Arrangement](https://www.wassenaar.org/about-us/), [Federal Register](https://www.federalregister.gov/documents/2015/05/20/2015-11642/wassenaar-arrangement-2013-plenary-agreements-implementation-intrusion-and-surveillance-items)).

The closer precedent is the 1990s "crypto wars." The U.S. classified strong cryptographic software as a munition under the Arms Export Control Act. Phil Zimmermann, who posted PGP to the internet in 1991, was placed under federal criminal investigation in February 1993 — closed without charges in January 1996. Commercial cryptography left the munitions list only with Executive Order 13026 in November 1996. And the decisive piece is the Export Administration Regulations' **"deemed export" rule**: showing controlled technology to a foreign national *inside* the United States counts as an export to that person's home country. Verbal briefings, email, even letting someone read a screen ([BIS](https://www.bis.doc.gov/index.php/regulations/export-administration-regulations-ear/14-policy-guidance/deemed-exports)). The machinery for gating technology access by nationality was built decades ago. Anthropic cutting off Americans along with everyone else was that rule meeting a consumer service.

The October 7, 2022 China semiconductor controls did not stop at equipment either. The "U.S. persons support" provision that took effect five days later swept in services and support of any kind to certain Chinese fabs — with no nexus to any EAR-controlled item at all. People and services were already in range.

So what was new in June is not that a service got controlled. It is **scale and speed.** The deemed-export rule operated one engineer, one lab at a time. Enforcement meant screening people individually: slow and expensive. What went dark in June was a service used by tens of millions, switched off instantly — no shipment, no customs, no license review. API calls don't travel by ship. That is precisely why they stop faster. **What changed was not the rule but its resolution.** Once that precedent exists, being an ally is no longer grounds for assuming continued access. That was Seoul's takeaway.

## Why the NYT read this as a warning to America

Motkin's argument is not praise for Korea. It is a warning aimed at Washington, and his key sentence is this: **"The global AI hegemony race may hinge not on which model is more advanced, but on which model is more widely used."**

He picked Korea as his example not because it is anti-American but for **exactly the opposite reason.** Korea is OpenAI's largest paid subscription market outside the United States and a close U.S. ally. That such a country put its own models first in a flagship national program is, Motkin wrote, "one of the clearest signs that America's AI strategy may be working against its own ambition to lead" ([News1](https://www.news1.kr/it-science/internet-platform/6397715)).

His prescription, accordingly, is not "contain Korea." It runs the other way.

| Motkin's diagnosis | His proposal |
|--------------|----------|
| America sells expensive closed models | Deliver frontier models to ordinary consumers **through overseas carriers** |
| Even allies can't trust access will persist | Institutionalize **continuity-of-service guarantees** |
| Developing countries can't absorb the cost | Have the U.S. **DFC subsidize usage costs** |

*Sources: [News1 (2026-12-24)](https://www.news1.kr/it-science/internet-platform/6397715), [Digital Today (2026-12-24)](https://www.digitaltoday.co.kr/news/articleView.html?idxno=726225)*

Note the irony in that first row. "Distribute through overseas carriers" describes **exactly the architecture Korea used** when it routed AI for Everyone through SKT and KT. If America adopts the prescription, Korean carriers become the channel again. That is less a contradiction than a description of where the contest actually is: not the model, but **the last mile of distribution.**

There was a time Washington held that lever. In April 2004, the U.S. Trade Representative challenged Korea's sole-standard mandate for WIPI, its homegrown wireless internet platform, as a telecom trade barrier; Korea settled by allowing foreign engines such as Qualcomm's BREW to ship alongside WIPI ([USTR](https://www.ustr.gov/archive/Document_Library/Press_Releases/2004/April/US_Korea_Resolve_Major_Trade_Dispute_in_Telecom_Sector_printer.html)). Twenty-two years ago, trade pressure worked. That this op-ed carries a "fix how we distribute" prescription instead of a threat says something about where that lever sits now.

The Financial Times ran a similar note around the same time. In a December 22 editorial, it likened AI self-sufficiency to nuclear deterrence and argued that — trust being the hard part — building frontier models alone may be less manageable for Britain than **"forming consortiums with middle-power partners like Europe or Korea"** ([Segye Ilbo](https://www.segye.com/newsView/20261224512194)). Korea, the FT noted, poured roughly 10 trillion won into this in 2026 alone.

Tellingly, the metaphor echoes one used inside Korea's presidential office. On December 27, Lee Hae-min, senior presidential secretary for AI and future planning, framed AI as a national security asset: countries that hold their own AI technology will be distinguished from those that don't, he said, by a gap as wide as the one between nuclear and non-nuclear states ([Digital Times](https://www.dt.co.kr/article/12102553)). When a commentator in London and an official in Seoul reach for the same metaphor, it suggests this is less a peculiarly Korean anxiety than **the emerging default position of every country that is neither the U.S. nor China.**

![Server rack with blinking green lights](https://images.unsplash.com/photo-1762163516269-3c143e04175c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NzQ5NjZ8MHwxfHNlYXJjaHw0fHxkYXRhJTIwY2VudGVyJTIwc2VydmVyJTIwcmFja3N8ZW58MXwwfHx8MTc5ODY2MTEyNXww&ixlib=rb-4.1.0&q=80&w=1080)
*Photo by [Domaintechnik](https://unsplash.com/@fslfsl?utm_source=spice-bandit-blog&utm_medium=referral) on [Unsplash](https://unsplash.com/photos/server-rack-with-blinking-green-lights-VHmBX7FnXw0?utm_source=spice-bandit-blog&utm_medium=referral)*

## Chinese open weights are filling the space Korea stepped out of

The real center of gravity in Motkin's argument is not Korea but **the countries that cannot do what Korea did.** Korea has the resources and the engineering base to go its own way: a large share of the memory chip market, and 10 trillion won to spend in a single year. What does a developing country do instead? It takes the model it can download and modify for free. China is sitting there.

<figure role="img" aria-label="February 2026 monthly open-weight downloads — Qwen 153.6 million, next eight organizations combined 71.2 million">
<svg viewBox="0 0 680 230" width="100%" height="auto" style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px" xmlns="http://www.w3.org/2000/svg">
<text x="24" y="32" font-size="17" font-weight="bold" fill="#23201D">Open-weight downloads — Qwen alone beats the next eight</text>
<text x="24" y="54" font-size="12.5" fill="#8A8378">Monthly downloads, February 2026 (millions) · Hugging Face data</text>
<text x="30" y="96" font-size="13.5" fill="#23201D" font-weight="bold">Qwen</text>
<rect x="150" y="78" width="460" height="30" fill="#1B4F8A"/>
<text x="600" y="98" font-size="13.5" fill="#FAF6EE" text-anchor="end" font-weight="bold">153.6M</text>
<text x="30" y="146" font-size="12.5" fill="#23201D">Next eight combined</text>
<rect x="150" y="128" width="213" height="30" fill="#A8BDD2"/>
<text x="373" y="148" font-size="13.5" fill="#23201D">71.2M</text>
<line x1="150" y1="166" x2="610" y2="166" stroke="#E5DECF" stroke-width="2"/>
<text x="150" y="186" font-size="12.5" fill="#8A8378">0</text>
<text x="363" y="186" font-size="12.5" fill="#8A8378" text-anchor="middle">71.2M</text>
<text x="610" y="186" font-size="12.5" fill="#8A8378" text-anchor="end">153.6M</text>
<text x="30" y="214" font-size="13" fill="#23201D">Qwen derivatives now exceed 300,000, and six-month cumulative downloads passed 3 billion.</text>
</svg>
<figcaption>The next eight are Meta, DeepSeek, OpenAI, Mistral, Nvidia, Z.ai, Kimi (Moonshot) and MiniMax. Qwen alone more than doubled their combined total. (February figures: ATOM Report / Hugging Face data, via SCMP. Six-month cumulative and derivative counts: Global Times)</figcaption>
</figure>

The shape of it: as of August 2026, Qwen had been downloaded more than 3 billion times over the preceding six months, passing Meta and Google to lead open-weight downloads, with derivative models topping 300,000 ([Global Times](https://www.globaltimes.cn/page/202608/1368313.shtml)). DeepSeek, by a Microsoft tally from early 2026, holds **11–14% share** in several African countries including Ethiopia, Zimbabwe, Uganda and Niger. Government-level adoption followed: Singapore's state-backed AI Singapore program chose Qwen over Meta's Llama as the base for its latest regional model, and Malaysia said its sovereign AI ecosystem would run on DeepSeek.

Then comes the people pipeline. At the World AI Conference in Shanghai in July 2026, China pledged **5,000 AI training and seminar programs for developing countries over five years** and launched the World AI Cooperation Organization with some 30 countries at the same event ([ZDNet Korea](https://zdnet.co.kr/view/?no=20260719001127)). The models are free; so is the training. Even if U.S. assessments put Chinese models roughly eight months behind, the story changes when you count users instead of benchmarks. That is Motkin's warning.

The pattern will feel familiar. In 1996, Netscape Navigator held 86% share and Internet Explorer was under 10%. Microsoft had already declared IE free in December 1995 and bundled it into Windows, and PC makers were barred from removing it or swapping in a rival. IE passed Navigator in September 1998. One common summary needs correcting, though: this was not "free beat better." IE 3.0 (August 1996) was already competitive, and 4.0 (1997) was judged superior on several fronts. **What free distribution bought was not a win over better technology — it was time to catch up.** The 2000s repeated it in mobile: Android was given away to take share, then locked it in through search and browser preinstall terms and anti-forking agreements — for which the European Commission fined Google €4.34 billion in July 2018 ([EC](https://ec.europa.eu/commission/presscorner/api/files/document/print/en/ip_18_4581/IP_18_4581_EN.pdf)). What China is doing now is the third staging of that script. The difference is that the thing being bundled is not an operating system but **a weights file** — and that the time it bought is about eight months' worth.

## The counterargument: 80% doesn't buy sovereignty

That is the case for the rule. Two weeks after launch, four objections have attached themselves to it. This is where I part ways with the NYT op-ed.

**First, a regulation cannot hide a performance gap.** The ministry said the service reached 90% of a paid foreign model's performance **"in some areas,"** benchmarked against GPT-5.6 Luna, the current default free-tier ChatGPT model. Artificial Analysis's intelligence index tells a different story.

<figure role="img" aria-label="Artificial Analysis Intelligence Index — Claude Fable 5.2 at 66, Solar Pro 4 at 14, Mi:dm K300 PRO at 11, A.X-K2 at 9, K-EXAONE at 8">
<svg viewBox="0 0 680 300" width="100%" height="auto" style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px" xmlns="http://www.w3.org/2000/svg">
<text x="24" y="32" font-size="17" font-weight="bold" fill="#23201D">Intelligence Index — higher is better (max gap: 58 points)</text>
<text x="24" y="54" font-size="12.5" fill="#8A8378">Artificial Analysis Intelligence Index · lower four are the models powering AI for Everyone</text>
<text x="30" y="96" font-size="13" fill="#23201D" font-weight="bold">Claude Fable 5.2</text>
<rect x="200" y="78" width="420" height="26" fill="#23201D"/>
<text x="610" y="96" font-size="13.5" fill="#FAF6EE" text-anchor="end" font-weight="bold">66</text>
<text x="30" y="134" font-size="13" fill="#23201D">Solar Pro 4 (Upstage)</text>
<rect x="200" y="116" width="89" height="26" fill="#1B4F8A"/>
<text x="299" y="134" font-size="13.5" fill="#23201D" font-weight="bold">14</text>
<text x="30" y="172" font-size="13" fill="#23201D">Mi:dm K300 PRO (KT)</text>
<rect x="200" y="154" width="70" height="26" fill="#4E7FA8"/>
<text x="280" y="172" font-size="13.5" fill="#23201D">11</text>
<text x="30" y="210" font-size="13" fill="#23201D">A.X-K2 (SKT)</text>
<rect x="200" y="192" width="57" height="26" fill="#A8BDD2"/>
<text x="267" y="210" font-size="13.5" fill="#23201D">9</text>
<text x="30" y="248" font-size="13" fill="#23201D">K-EXAONE (LG AI Research)</text>
<rect x="200" y="230" width="51" height="26" fill="#A8BDD2"/>
<text x="261" y="248" font-size="13.5" fill="#23201D">8</text>
<line x1="200" y1="264" x2="620" y2="264" stroke="#E5DECF" stroke-width="2"/>
<text x="200" y="284" font-size="12.5" fill="#8A8378">0</text>
<text x="410" y="284" font-size="12.5" fill="#8A8378" text-anchor="middle">33</text>
<text x="620" y="284" font-size="12.5" fill="#8A8378" text-anchor="end">66</text>
</svg>
<figcaption>Benchmarks measure different things, so no single index settles the question. But the direction is consistent, and the distance from the self-reported "90%" is large. (Sources: The Elec, Dec 2026; JoongAng Ilbo Factpl, 2026-12-20, citing Artificial Analysis)</figcaption>
</figure>

The industry's real complaint is not the numbers but **the undisclosed basis**: which foreign models were used as comparators, and by what evaluation items and methods the 90% was derived, were never published ([The Elec](https://www.thelec.kr/news/articleView.html?idxno=66272)). The government does not dispute the gap. On December 27, senior secretary Lee Hae-min conceded **"the performance is, yes, short"** while drawing a line: "this was not released to compete on performance with the strongest foreign models" ([Newspim](https://www.newspim.com/news/view/20261227000070)). The goal is access, not benchmarks. An honest answer — except that users don't make that distinction for you.

**Second, if nobody uses it, 80% means nothing.** Average daily visitors over the first three days came to 2.03 million. But only 631,000 of those actually entered a question or command — 31% of visitors ([MSIT, Dec 18](https://zdnet.co.kr/view/?no=20261218151227)). And by app-based tracking (a different measurement basis), the decline is steep. Per Mobile Index, SKT's A.Dot All fell from 342,895 daily active users on the 15th to 228,750 on the 20th, **down 33.3%**, while KT's Ieum Cube collapsed from 136,260 to 29,482, **down 78.4%** — a combined 46.1% drop in five days ([Dealsite](https://dealsite.co.kr/articles/175188)).

<figure role="img" aria-label="AI for Everyone daily active users — December 15 versus December 20, A.Dot All down 33.3%, Ieum Cube down 78.4%">
<svg viewBox="0 0 680 280" width="100%" height="auto" style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px" xmlns="http://www.w3.org/2000/svg">
<text x="24" y="32" font-size="17" font-weight="bold" fill="#23201D">Five days after launch — daily active users</text>
<text x="24" y="54" font-size="12.5" fill="#8A8378">In 10,000s · Dec 15 (launch) to Dec 20 · Mobile Index</text>
<line x1="70" y1="210" x2="640" y2="210" stroke="#E5DECF" stroke-width="2"/>
<rect x="110" y="86" width="56" height="124" fill="#A8BDD2"/>
<text x="138" y="78" font-size="13" fill="#23201D" text-anchor="middle">34.3</text>
<rect x="176" y="127" width="56" height="83" fill="#1B4F8A"/>
<text x="204" y="119" font-size="13" fill="#23201D" text-anchor="middle">22.9</text>
<text x="171" y="232" font-size="13.5" fill="#23201D" text-anchor="middle" font-weight="bold">SKT A.Dot All</text>
<text x="171" y="252" font-size="13" fill="#8A8378" text-anchor="middle">-33.3%</text>
<rect x="300" y="161" width="56" height="49" fill="#A8BDD2"/>
<text x="328" y="153" font-size="13" fill="#23201D" text-anchor="middle">13.6</text>
<rect x="366" y="199" width="56" height="11" fill="#1B4F8A"/>
<text x="394" y="191" font-size="13" fill="#23201D" text-anchor="middle">2.9</text>
<text x="361" y="232" font-size="13.5" fill="#23201D" text-anchor="middle" font-weight="bold">KT Ieum Cube</text>
<text x="361" y="252" font-size="13" fill="#8A8378" text-anchor="middle">-78.4%</text>
<rect x="490" y="37" width="56" height="173" fill="#A8BDD2"/>
<text x="518" y="29" font-size="13" fill="#23201D" text-anchor="middle">47.9</text>
<rect x="556" y="117" width="56" height="93" fill="#1B4F8A"/>
<text x="584" y="109" font-size="13" fill="#23201D" text-anchor="middle">25.8</text>
<text x="551" y="232" font-size="13.5" fill="#23201D" text-anchor="middle" font-weight="bold">Combined</text>
<text x="551" y="252" font-size="13" fill="#8A8378" text-anchor="middle">-46.1%</text>
<rect x="70" y="262" width="14" height="12" fill="#A8BDD2"/>
<text x="92" y="273" font-size="12.5" fill="#23201D">Dec 15</text>
<rect x="152" y="262" width="14" height="12" fill="#1B4F8A"/>
<text x="174" y="273" font-size="12.5" fill="#23201D">Dec 20</text>
<text x="230" y="273" font-size="12.5" fill="#8A8378">Kakao&#39;s Toktok Doctor sits inside KakaoTalk, excluded from app tracking.</text>
</svg>
<figcaption>This is what the curve looks like once launch-week curiosity drains out. Five days is too short to judge a service, but it does read as weak return motivation. (Source: Dealsite, 2026-12-21, citing Mobile Index)</figcaption>
</figure>

Five days of data cannot declare failure. Early churn is normal for new apps, and the curve could change once public-service integrations come online. [Launch-day access delays and errors](/en/blog/2026-12-16-modu-ai-error-access-delay-first-day/) also dented first impressions. Still, if "the most widely used model wins" is the premise of Motkin's argument, it's worth noting that **Korea is also the first place that premise gets tested.** Quality problems surfaced too: a review by the civic group VANK found errors in 93 of 299 answers about Africa (31.1%), and, in a broader 954-answer review across six subject areas, it got basic facts about Gyeongbokgung Palace and hanbok wrong ([Gonggam News](https://www.gokorea.kr/news/articleView.html?idxno=890340)).

**Third, Korea has run this experiment before.** From April 1, 2005, every mobile handset sold in Korea was required to carry WIPI, the domestic wireless internet platform. The rationale was to cut duplicated development costs across manufacturers and protect Korean content companies. The structure is nearly identical to the 80% rule: the state manufactures demand for a domestic platform. So is the ending, and it is on the record. In December 2008 the Korea Communications Commission voted to drop the mandate, and after a grace period it was abolished on April 1, 2009 ([Hankook Ilbo](https://www.hankookilbo.com/news/article/200812110063409201)). The reason was not performance but **isolation.** The mandate functioned as an entry barrier for foreign handsets, leaving Korea a market apart, and complaints about restricted consumer choice piled up. The iPhone 3GS arrived on November 28, 2009, about eight months after repeal.

What WIPI teaches is not that domestic mandates are wrong. It is that **demand created by mandate evaporates the moment there's a reason to lift the mandate.** A day will come when the 80% rule is relaxed too. What is still standing then is this program's actual report card.

**Fourth, the sharpest objection — the boundary of "domestic" is blurrier than it looks.** In January 2026, Naver Cloud and NC AI were eliminated in the first-stage evaluation of the sovereign AI foundation model program. That Naver Cloud's model had borrowed **Alibaba Qwen's vision encoder and weights** became a point of contention regarding the independence criteria ([Digital Daily](https://m.ddaily.co.kr/page/view/2026011519085493864)). Naver had explained, even before the evaluation, that it used Qwen's vision encoder because it performed better for the model at hand, that it was swappable at any time, and that building a sovereign model doesn't mean machining your own screws; after the result, it said it respected the ministry's judgment. And **in April 2026 Naver Cloud completed its own vision encoder and began folding it into its multimodal models** ([ZDNet Korea](https://zdnet.co.kr/view/?no=20260417091838)). That particular issue is one the company closed out within a year.

What remains is not a company problem but a structural one in the rule. **A regulation written to reduce dependence on American closed models lands on the same table as the problem of screening Korean models built atop Chinese open weights.** As noted, foreign API calls already went to 0%. The problem did not disappear; it relocated. With foreign share gone from the call mix, every remaining question becomes "where did the weights inside that 100% come from?" **The number 80% counts calls. It cannot count the lineage of weights.** That gap is exactly why the government says it will draft separate "technical, policy and ethical" independence criteria — while conceding that nowhere in the world is there yet an agreed definition of what "independent" means.

Money is still outstanding too. The structure of the 2027 budget — 170 billion won of 250 billion, or 68%, going to GPUs and infrastructure — I covered [in the earlier piece](/en/blog/2026-12-02-modu-ai-launch-when-december-15-free/). What's new is the National Assembly Budget Office's assessment: the budget was drafted **without sufficient review of how long free access will be supported, what will eventually be charged for, how participating companies will build their own revenue models, or what the medium-to-long-term fiscal requirement is** ([NABO, 2027 Budget Analysis by Committee](https://nabo.go.kr/board/file/down.do?fid=33319663)). Declaring something public infrastructure and sustaining it as public infrastructure are different jobs.

Push the road metaphor to the end and the precedent is right there. The 1956 Federal-Aid Highway Act had Washington pay 90% of construction while maintenance stayed with the states; Korea's high-speed information network program, begun in 1995, finished in 2005, five years ahead of target. But roads and fiber stay put once laid, whereas **an AI service bills you on every call.** It is less a road with a resurfacing budget than a road that mails you an invoice every month.

## What to watch from here

Korea's self-reliance attempts include successes, too. The TDX electronic switching system was domesticated in 1986, and on that wireline switching experience Korea launched the world's first commercial CDMA service in Incheon and Bucheon on January 1, 1996. What separates TDX and CDMA from WIPI is not whether they were Korean. It is **whether demand was created by the technology or by the mandate.** TDX got used because it was good enough. WIPI got used because you had to. The 80% rule starts on the latter side of that line. Whether it walks over to the former is the thing worth watching.

So, to sum up: 80% is not confidence in performance but the price tag on being cut off once, in June. The blackout was reversed, but what those 18 days produced was the lesson that being an ally guarantees nothing — and what that lesson bought was a domestic demand chain. The NYT was right to read it as a warning. It's just that the warning is addressed to Washington and the invoice is addressed to Seoul.

Three indicators matter more than benchmark scores from here:

1. **Retention** — not absolute DAU but week-four and week-eight return rates. Where the floor sits after curiosity drains out is the real value of "widely used."
2. **The wording of the independence criteria** — how the forthcoming standard handles cases like the Qwen vision encoder. That is where "domestic" gets defined.
3. **The paid-conversion design** — what happens after the 250 billion won budgeted for 2027. If the gap NABO flagged goes unfilled, this ends as a temporary subsidy rather than public infrastructure.

Model performance rankings shift every quarter. But **once it has been demonstrated that access can be gated by nationality, that cannot be undemonstrated.** What was lifted on June 30 was the guidance, not the precedent. If 80% looks like an expensive number, the place to start is noticing that it was priced in Washington, not Seoul.

---

### Sources

- [News1, "NYT Spotlights Korea's 'AI for Everyone' as a Warning to U.S. AI Dominance" (2026-12-24)](https://www.news1.kr/it-science/internet-platform/6397715)
- [Segye Ilbo, "NYT Op-Ed: 'AI for Everyone' Warns U.S. Strategy / FT: 'Team Up With Korea'" (2026-12-24)](https://www.segye.com/newsView/20261224512194)
- [Electronic Times, "'AI for Everyone': Korean Models the Rule, Foreign the Bare Minimum" (2026-07-21)](https://www.etnews.com/20260721000266)
- [iNews24, "'AI for Everyone' Runs 100% Korean Models" (2026-12-24)](http://www.inews24.com/view/9991871)
- [Hankook Ilbo, "Claude Blackout: First Case of Gating AI Access by Nationality" (2026-06-14)](https://www.hankookilbo.com/news/article/A2026061415510003391)
- [Korea Economic Daily, "Commerce Dept. Lifts Anthropic Export Controls" (2026-07-01)](https://www.hankyung.com/article/2026070183547)
- [The Elec, "KT 11, SKT 9 in Foreign Benchmarks — Is 'AI for Everyone' Really at 90%?" (2026-12)](https://www.thelec.kr/news/articleView.html?idxno=66272)
- [Dealsite, "250 Billion Won Next Year for 'AI for Everyone' — Users Down 46% in Five Days" (2026-12-21)](https://dealsite.co.kr/articles/175188)
- [Newspim, "Presidential AI Secretary Lee Hae-min: 'The Performance Is Short'" (2026-12-27)](https://www.newspim.com/news/view/20261227000070)
- [Digital Daily, "K-AI 'Independence' Dilemma Deepens; Government to Set Scoring Criteria" (2026-01-15)](https://m.ddaily.co.kr/page/view/2026011519085493864)
- [Global Times, "Alibaba's Open-Source AI Model Qwen Overtakes Meta, Google" (2026-08)](https://www.globaltimes.cn/page/202608/1368313.shtml)
- [NABO, "2027 Budget Analysis by Committee (Science, ICT, Broadcasting and Communications)" (2026-10)](https://nabo.go.kr/board/file/down.do?fid=33319663)
- [U.S. Bureau of Industry and Security, "Deemed Exports"](https://www.bis.doc.gov/index.php/regulations/export-administration-regulations-ear/14-policy-guidance/deemed-exports)
- [USTR, "U.S. and Korea Resolve Major Trade Dispute in Telecom Sector" (2004-04)](https://www.ustr.gov/archive/Document_Library/Press_Releases/2004/April/US_Korea_Resolve_Major_Trade_Dispute_in_Telecom_Sector_printer.html)

*This piece is commentary based on publicly available policy and market information. It is not investment advice regarding any company.*
