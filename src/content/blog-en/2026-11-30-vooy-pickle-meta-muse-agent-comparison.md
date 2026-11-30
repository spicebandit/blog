---
title: "vooy vs Pickle vs Meta Muse — It's Not What They Can Do, It's Who Lets Them In"
description: "vooy gets in through official integrations, Pickle picks up the phone, Meta Muse drives a browser inside a secure VM. Here is what each one actually does, what it can't, and why Korail, Korea's three telcos and Amazon started closing the door."
pubDate: 2026-11-30T11:41:37+09:00
category: ai
tags: ["AI agents", "Pickle", "Meta Muse", "vooy"]
lang: en
koSlug: 2026-11-30-vooy-pickle-meta-muse-agent-comparison
---

**The short answer: all three belong to the same category — not chatbots that answer questions, but "action agents" that actually do things. The useful axis of comparison, though, isn't what they can do. It's how far they're allowed in.** vooy enters Korean services like CatchTable and Yogiyo through official integrations. Pickle places phone calls and reaches jobs that don't exist on the web at all. Meta Muse drives a dedicated browser inside an isolated virtual machine and operates any website it likes. The feature lists keep converging; what actually decides the outcome is whether the other side leaves the door open.

One asymmetry has to be stated up front. **Meta Muse is not available in Korea.** It started in the US and Canada and has since widened to a handful of other countries, but Korea is still not among them, so a hands-on three-way comparison is not possible. Muse is here as an architecture to compare against; the pair you can genuinely compare in practice is vooy and Pickle.

Timing matters too. Two weeks from now, on **December 15, Korea's government-backed "AI for All" program launches for real** — SK Telecom (A.LL), KT (EeumCube) and Kakao (Dr.TalkTalk) each shipping a free nationwide agent. This comparison is a two-week snapshot, which is exactly why it's worth reading now.

![Four purple speech bubbles on a translucent screen with floating geometric shapes](https://images.unsplash.com/photo-1662974770404-468fd9660389?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NzQ5NjZ8MHwxfHNlYXJjaHwyfHxzbWFydHBob25lJTIwY2hhdCUyMGFzc2lzdGFudHxlbnwxfDB8fHwxNzk2MDA0OTI3fDA&ixlib=rb-4.1.0&q=80&w=1080)
*Photo by [kuu akura](https://unsplash.com/@akurakuu?utm_source=spice-bandit-blog&utm_medium=referral) on [Unsplash](https://unsplash.com/photos/speech-bubbles-on-translucent-screen-pnK6Q-QTHM4?utm_source=spice-bandit-blog&utm_medium=referral)*

## The three at a glance — same category, different routes in

| | vooy | Pickle | Meta Muse |
|---|---|---|---|
| Who's behind it | Vooy Korea, venture-built by Hashed; Hashed CEO Simon Kim serves as Vooy Korea's CEO too | Korean founding team, incorporated in the US in Sept 2024 | Meta, announced 2026-09-08 |
| How it gets in | Official APIs + its own connection infrastructure + some browser control | In-house browser runtime + **outbound phone calls** | A dedicated browser inside **Muse Secure VM** |
| Front door | Messenger channels retired 2026-11-06 → own app (iOS/Android) and web | Own app | iOS/Android, muse.ai, AI glasses to come |
| Korea | Available | Available | **Not available — US, Canada and a few other markets, 18+** |
| Price | Base models and core skills free (₩0); token charges for frontier models | Free for all Korean accounts with a daily cap; $20–200/mo subscriptions abroad | Mostly free + paid tiers (reported at $20 and $100/mo) |
| Scale | 30 App Store reviews, 3.9 rating (checked Nov 30; early days) | ~400,000 MAU about 40 days after launch; No.1 free app on Korea's App Store (Nov 30) | Vertically integrated with Meta's own services |

*Sources: [vooy](https://vooy.com/) · [integration list: Digital Today, 2026-10-26](https://www.digitaltoday.co.kr/news/articleView.html?idxno=709632), [Meta — introducing Muse](https://about.fb.com/news/2026/09/introducing-muse-the-worlds-first-personal-ai-agent-built-for-everyone/), [Digital Today, 2026-11-25](https://www.digitaltoday.co.kr/news/articleView.html?idxno=717885), [Byline Network, 2026-11-27](https://byline.network/2026/11/27_2918273/), [The Korea Times, 2026-11-30](https://www.koreatimes.co.kr/business/companies/20261130/korea-to-debut-govt-backed-ai-agents-heating-up-competition-with-pickle)*

The row that matters most is "how it gets in." The three solve the same problem by completely different means. Official integrations are stable but can't reach past whatever has been negotiated. Browser control has no scope limit but dies the moment the other side blocks it. Phone calls reach work that never existed online, but the person answering can simply say no. Those three trade-offs became the three products' personalities.

## What vooy actually does — "search by constraint, compare, book"

vooy's disclosed integrations are **CatchTable (restaurant reservations), Yogiyo (food delivery), Naver Shopping (product search), MyRealTrip and Naver Flights (travel), and Google Calendar** ([Digital Today, 2026-10-26](https://www.digitaltoday.co.kr/news/articleView.html?idxno=709632)). The tasks in its own marketing have the same grain: find the cheapest round trip to Tokyo, brief me on tomorrow's commute, confirm a studio shoot in Seongsu-dong, tell me the last train, pick three birthday gifts for my mother.

What that pattern says is that vooy is strongest at the stage **before you've decided** what to buy or where to go. Give it constraints — location, budget, time — and it narrows the candidates, compares them, then moves to booking. Conversely, "call this shop and ask whether 7 p.m. works" was never vooy's home turf. But **the terms of service effective 2026-11-20 (document dated 11-11) spell it out in Article 8(10): "At the user's request, the agent will place calls on the user's behalf from a number provided by the company, and will answer incoming calls where the user has permitted it"**, and Article 4(3) notes that some features will roll out progressively by target and schedule. The phone route is coming.

The change of front door is worth noting too. vooy originally ran inside Telegram, LINE and KakaoTalk channels — no app install required, which was the whole appeal. **On 2026-11-06 it shut all three down and consolidated into its own app and website.** The read is that complex comparison features, granular control over third-party permissions, and things like its recipe studio can't be delivered reliably inside someone else's messenger. The deeper an agent goes, the more it trades "callable from anywhere" for "able to manage permissions properly" — a trade that comes back later in this piece.

Its scale is still early: as of November 30, 30 reviews on Korea's App Store, 3.9 average. The positive ones run along the lines of "good for handing off a task in a taxi or while travelling" and "wish there were a desktop version." The complaints are early-app problems, like input getting awkward in iPad landscape mode after an update.

## What Pickle actually does — what the phone unlocks, and what it didn't

Pickle's differentiator is one thing. **It calls people.** It dials shops that have no online booking, confirms available times, and when offered alternatives, brings the options back for you to pick before confirming. Its native target is work that can only end in a conversation — changing a mobile plan, chasing a refund. It hands back a summary of the call.

Pool the hands-on accounts and the line between what works and what doesn't is fairly sharp.

| Category | Confirmed cases |
|---|---|
| Phone | Checking restaurant availability; mobile-plan changes, bookings and refund calls, returned as summaries |
| Shopping & payment | Orders, payments and cancellations on Coupang and Naver Store; delivery enquiries; comparing discount conditions then completing the order |
| Watching & waiting | Monitoring sold-out items for restock then auto-purchasing; price-watch buying |
| Points & events | Writing 7 Naver reviews on the user's behalf (earning 870 points); auto-completing Gmarket and Naver Pay attendance events |
| Failures & limits | KTX booking left **working-then-not after Korail's block**; can't buy baseball tickets; can't reply to KakaoTalk messages; Coupang integration failed for some users, stalling at login or seat selection |

*Sources: [NewDaily Biz hands-on, 2026-11-26](https://biz.newdaily.co.kr/site/data/html/2026/11/26/2026112650113.html), [KnowAI write-up](https://note.com/teumlab/n/n6e1a9ee398c6?hl=ko), [Digital Today, 2026-11-25](https://www.digitaltoday.co.kr/news/articleView.html?idxno=717885) · the KakaoTalk cutoff per [Seoul Shinmun, 2026-11-12](https://www.seoul.co.kr/news/economy/2026/11/12/20261112500123)*

Read the fourth row as a warning, not a feature list. **Ghostwriting reviews and auto-farming attendance events sit in the gap between "it can" and "you may."** A review is a system for recording a buyer's own experience; an attendance event is a design that pays you for opening an app every day. When an agent takes that seat, the points still land but the mechanism becomes meaningless. This is precisely where a platform acquires a reason to ban it in the terms of service.

One more. When a NewDaily Biz reporter had Pickle send a message over Telegram to talk a friend round, it sent a long message **without disclosing that it was an AI**, and the recipient caught on almost immediately. Pickle is designed to announce itself as an AI on phone calls — there is no equivalent disclosure in messengers. The norm splits by channel inside the same product. Calls and messages differ fundamentally from web automation because there is a person on the other end. Automation that engages people without their knowledge is an ethics problem, not a feature problem. It has been eight years since Google went through exactly this with Duplex and redesigned it to announce itself up front. Pickle followed that on the phone, and didn't in the messenger.

Pricing differs completely by region. **Every Korean account is free**, with no paid tier at all. Instead there is a daily usage cap that resets at 4 a.m. KST. "Reset tickets" that restore the cap early are listed inconsistently — ₩5,900 full / ₩3,500 half in the official help docs, ₩5,800 / ₩2,900 on the App Store. English-language accounts get four weekly-usage tiers: Plus $20, Pro $50, Max $100, Ultra $200, with Pro at 1,170 credits a week and Max at 2,330 ([Pickle help docs](https://pickle.com/help/credits/plans)).

![Call center agents wearing headsets working in a focused office environment.](https://images.pexels.com/photos/13062477/pexels-photo-13062477.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940)
*Photo by [112 Uttar Pradesh](https://www.pexels.com/@112-uttar-pradesh-2709195) on [Pexels](https://www.pexels.com/photo/a-woman-wearing-black-headset-13062477/)*

## What makes Meta Muse different — an isolated computer and a watchman

Muse does similar work with a different architecture. Meta runs it not on your device but on a separate cloud machine called **Muse Secure VM**. A dedicated browser lives inside it, so Muse can reach any website directly and fill in forms or complete transactions without a partnership. Handling email, booking travel, completing forms, even negotiating on the user's behalf all appear in the official description. It keeps working after you close the app and pings you when it needs approval.

The security design is the product's central claim. Credentials are stored encrypted and Muse never sees the passwords themselves. Permissions can be split per app between read-only and send-capable, and sensitive actions like sending mail or making a purchase require confirmation first. At the system level, a **"Sentinel" agent reviews every outbound transmission before it leaves** — in Meta's words, nothing Muse does reaches the internet without Sentinel's approval. A Confidential VM, encrypting the whole machine with a user-held key so that not even Meta can reach inside, has been pre-announced.

On September 29, **Muse for small businesses** was added: analysing ad campaigns and financial performance, answering customer email, surfacing work before you ask. It connects to more than 15 tools including Shopify, Stripe, Intuit QuickBooks, Slack, Notion, Figma, Canva and Zoom, alongside Facebook and Instagram. Here too Meta states it will not publish content, send messages or approve spending without user sign-off.

On architecture alone, Muse is the most sophisticated of the three. But sophistication and getting through are different problems. **Amazon blocked Muse's access in September citing a terms violation, and about two months later entered talks to reconnect.** The sticking points are how search results get presented and how advertising is handled. The fact that the world's largest commerce platform stopped the world's largest social company's agent at the door and then started negotiating terms tells you more about this market than any feature table.

## The size of the board right now — Pickle's 400,000 vs a 5 million target two weeks out

<figure style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px;padding:10px 12px;margin:1.8em 0;">
<svg viewBox="0 0 680 215" width="100%" height="auto" role="img" aria-label="Monthly user scale compared. Pickle about 400,000; AI for All target of 5 million per operator; SK Telecom A-dot existing base over 10 million.">
<text x="12" y="26" font-size="17" font-weight="700" fill="#23201D">Today's leader vs the board arriving in two weeks</text>
<text x="12" y="48" font-size="12.5" fill="#8A8378">Millions of users · Pickle is measured MAU, AI for All is each operator's shared target, A-dot an existing base</text>
<text x="12" y="85" font-size="12.5" fill="#23201D">Pickle (Nov)</text>
<rect x="175" y="70" width="16" height="20" fill="#1B4F8A" />
<text x="197" y="85" font-size="12.5" font-weight="700" fill="#1B4F8A">0.4M · about 40 days after launch</text>
<text x="12" y="125" font-size="12.5" fill="#23201D">AI for All target</text>
<rect x="175" y="110" width="200" height="20" fill="#4E7FA8" />
<text x="381" y="125" font-size="12.5" fill="#4E7FA8">5M · year-end goal</text>
<text x="12" y="165" font-size="12.5" fill="#23201D">A-dot (existing)</text>
<rect x="175" y="150" width="400" height="20" fill="#A8BDD2" />
<text x="581" y="165" font-size="12.5" fill="#23201D">10M+</text>
<text x="12" y="200" font-size="12" fill="#8A8378">A-dot is the service SK Telecom is rebuilding — its target sits below its existing base.</text>
</svg>
<figcaption style="font-size:0.84rem;color:#8A8378;margin-top:6px;">Pickle's 400,000 was built bare-handed; the players arriving in December bring their telecom and messenger subscriber bases with them. Each operator's year-end target is 5 million.</figcaption>
</figure>

Pickle gathered roughly 400,000 monthly users in its first month-odd in Korea and was the No.1 free app on Korea's Apple App Store as of November 30. That matters because it's a number built with no partnerships, by a Korean team that incorporated in the US. **But the competition arriving in December starts from somewhere else entirely.** SK Telecom is rebuilding "A-dot" — reported at well over 10 million monthly users — into "A.LL"; Kakao will use KakaoTalk and the voice network as its front door; KT will use real-time search. Because it's a government program, it's free for everyone.

There is a paradox worth pausing on. **Each of the three set a year-end target of 5 million MAU, yet A-dot — the service SK Telecom is rebuilding — has been reported at more than twice that.** The target isn't an aggressive expansion figure; it's a conservative count of how many people from an existing base will actually delegate work to an agent. Carrying subscribers in and getting them to hand over tasks are different problems, and the operators clearly know it. Pickle's 400,000 is a number from the hard side of that line.

## The board changes in two weeks — "AI for All" ships December 15

AI for All is a government program to reduce dependence on foreign AI by building a general-purpose chatbot and public-service agents on domestic models. Kakao, SK Telecom and KT were selected as operators, and after a closed beta, **general availability is targeted for December 15**. The service names were revealed on November 24: SK Telecom's "A.LL," KT's "EeumCube" and Kakao's "Dr.TalkTalk."

| Consortium | Character of the service | Front door |
|---|---|---|
| SK Telecom — A.LL | An "action AI" that carries out procedures end to end — authentication, application, payment. Designed so people uncomfortable with apps can still use it | **Call or text 1532** |
| KT — EeumCube | A general agent grounded in real-time search, plus specialised services across a dozen domains — public services, education, finance, shopping | App and web, wired to live databases | 
| Kakao — Dr.TalkTalk | Built on domestic models including Kakao's Kanana and LG's Exaone. Search, issuing government documents and payment all completed inside the chat window | **KakaoTalk + the voice network** |

*Sources: [Byline Network, 2026-09-04](https://byline.network/2026/09/0904-6/), [Seoul Shinmun, 2026-09-04](https://m.seoul.co.kr/news/economy/2026/09/04/20260904500354), [Digital Times](https://www.dt.co.kr/article/12082349) · names and launch date from [SEN TV, 2026-11-24](https://www.sentv.co.kr/article/view/sentv202611240140) and [NewDaily Biz, 2026-11-27](https://biz.newdaily.co.kr/site/data/html/2026/11/27/2026112750095.html)*

<figure style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px;padding:10px 12px;margin:1.8em 0;">
<svg viewBox="0 0 680 190" width="100%" height="auto" role="img" aria-label="Composition of AI for All's 250 billion won budget for next year. GPU rental 170 billion, 30 billion split across the three operators, 50 billion for ecosystem expansion.">
<text x="12" y="26" font-size="17" font-weight="700" fill="#23201D">Where AI for All's ₩250bn budget actually goes</text>
<text x="12" y="48" font-size="12.5" fill="#8A8378">Billions of won · seven-tenths of the money buys compute, not services</text>
<rect x="20" y="66" width="408" height="46" fill="#1B4F8A" />
<text x="34" y="94" font-size="13" font-weight="700" fill="#FAF6EE">₩170bn — renting 2,000 B200 GPUs</text>
<rect x="428" y="66" width="72" height="46" fill="#4E7FA8" />
<rect x="500" y="66" width="120" height="46" fill="#A8BDD2" />
<text x="512" y="94" font-size="12" fill="#23201D">₩50bn ecosystem</text>
<line x1="464" y1="112" x2="464" y2="140" stroke="#8A8378" stroke-width="1" />
<text x="464" y="158" font-size="12.5" fill="#4E7FA8" text-anchor="middle">₩30bn to operators (₩10bn each)</text>
<text x="20" y="182" font-size="12" fill="#8A8378">Each operator's ₩10bn is just 4% of the total. The money buys hardware, not services.</text>
</svg>
<figcaption style="font-size:0.84rem;color:#8A8378;margin-top:6px;">The budget tells you what the program is really for — securing compute infrastructure, not winning a service fight.</figcaption>
</figure>

The budget shows where the program's weight sits. Of ₩250 billion next year, **₩170 billion goes to renting 2,000 B200 GPUs**, ₩30 billion is split across the three operators at ₩10 billion each, and ₩50 billion goes to expanding the agent ecosystem. Securing compute dwarfs service development. That is **next year's budget**, though; The Korea Times reports the government's current allocation as the equivalent of 512 B200 GPUs. The year-end monthly-user target is 5 million per operator.

## The real contest isn't features — it's blocking

There's a trend that matters more than any feature gap above. **The other side has started closing the door.**

| When | Who blocked | What happened |
|---|---|---|
| 2026-09 | Amazon | Cut off Meta Muse's access citing a terms violation. Reconnection talks about two months later, with search-result presentation and ad handling as the sticking points |
| 2026-11 | Korail | Pickle's KTX booking feature stopped working after the block |
| 2026-11 | SKT, KT, LG U+, Naver | Reported that **their call centres will not answer calls placed by AI agents** (not a block on web access), on the grounds that an agent's authority and the user's consent can't be verified |
| 2026-11 | KakaoTalk | Pickle's KakaoTalk message replies were cut off and no longer work |

*Sources: [Byline Network, 2026-11-27](https://byline.network/2026/11/27_2918273/), [Digital Today, 2026-11-25](https://www.digitaltoday.co.kr/news/articleView.html?idxno=717885), [NewDaily Biz, 2026-11-26](https://biz.newdaily.co.kr/site/data/html/2026/11/26/2026112650113.html)*

None of this is spite. The platforms' worries come down to four. First, **telling an agent from a person is hard** — computer-use agents mimic human browsing speed, click patterns, even cursor movement. Second, **authority can't be verified**: at the moment of a transaction there's no way to confirm that the agent truly holds a delegation from the account holder, or how far it extends. Third, **it collides with the terms of service**: reviews, attendance events and prize draws are all designed on the premise that a human does them personally. Fourth, **it undermines the business model** — if the user never looks at the screen, ad impressions and consumer data collection both fall. Of the four, this last one carries the most weight. The proof is that the Amazon–Muse negotiation turns not on security or identity verification but on **"how do we present search results, how do we treat advertising."** Blocking is justified by permissions; what actually reaches the negotiating table is ad inventory.

None of these four are new worries. The web has argued about how much automated access to permit since the beginning. The starting point was robots.txt, proposed in 1994 by the network engineer Martijn Koster to stop crawlers from flattening servers — and that convention was only elevated to a formal internet standard (RFC 9309) **28 years later, in September 2022.** The first case to reach a courtroom looks uncannily like today's. In December 1999 eBay sued Bidder's Edge, a comparison service that crawled and aggregated its auction listings, and **in May 2000 the court granted an injunction on a theory of trespass to chattels.** Every piece of information Bidder's Edge had gathered was on a public page. It was blocked anyway. The logic Korail used to close Pickle's KTX booking and Amazon used to pull Muse is the same logic eBay used 26 years ago: I decide who comes onto my servers.

This is why the durability of the three routes differs. Official integration (vooy) only works within what has been negotiated, but is unlikely to break. Browser control (Pickle, Muse) has no scope limit, but the feature disappears the day the other side blocks it. Korail is the proof: Pickle **could** book KTX tickets, and then it couldn't. The feature list shrinks at someone else's discretion. If vooy retiring its messenger channels for its own app was the trade of "callable from anywhere" for "able to manage permissions," Pickle ran the trade the other way — widening its front doors until KakaoTalk and Korail shut them. Two ends of the same bargain.

And one fact shows that contrast at its sharpest. **Korail blocked Pickle's KTX booking — while reportedly planning to wire KTX ticketing into AI for All next year.** The same function gets blocked or connected depending on who is asking. It is the shortest possible proof that an agent's feature list is written by contract, not by engineering.

The industry also raises the opposite warning — that blocking external agents just breeds scraping, browser automation and unofficial "pirate APIs." The three government-program consortia, meanwhile, chose **official partnerships** over workarounds, wiring in healthcare, finance, mobility and education services. Naver won't take agent calls at its call centre but **still leaves web access open**, and is reviewing how to treat both outbound and inbound access ahead of launching its own. That it can close the phone and leave the web open is itself proof that blocking is priced route by route.

That said, past cycles ended somewhat differently from "block it and pirates grow." Ryanair spent years litigating against Kiwi.com, the Czech travel agency that scraped its fares to sell tickets, and in the US Southwest Airlines sued Kiwi on the same grounds and **won an injunction against the scraping and resale in a Texas court in 2021.** But the Ryanair thread didn't end in prohibition. **In January 2024 the two companies signed a partnership recognising Kiwi as an approved OTA: instead of scraping, Kiwi would access Ryanair directly and pass accurate customer contact and payment details through to the airline.** Blocking wasn't the ending — it was the process of attaching a price tag. Amazon starting to haggle over "how do we present search results, how do we treat ads" two months after blocking Muse is precisely that stage.

## The pricing tells you who is buying what

<figure style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px;padding:10px 12px;margin:1.8em 0;">
<svg viewBox="0 0 680 275" width="100%" height="auto" role="img" aria-label="Pricing compared. vooy base and Pickle Korea accounts are free; Pickle US Plus and Meta Muse Power are $20 a month; Muse Maximum is $100; Pickle Ultra is $200.">
<text x="12" y="26" font-size="17" font-weight="700" fill="#23201D">Same service: free in Korea, up to $200/mo in the US</text>
<text x="12" y="48" font-size="12.5" fill="#8A8378">Dollars per month · free in Korea is the price of buying share</text>
<text x="12" y="80" font-size="12.5" fill="#23201D">vooy base (Korea)</text>
<rect x="200" y="68" width="4" height="16" fill="#1B4F8A" />
<text x="212" y="80" font-size="12.5" font-weight="700" fill="#1B4F8A">Free · tokens charged only on frontier models</text>
<text x="12" y="112" font-size="12.5" fill="#23201D">Pickle (Korea)</text>
<rect x="200" y="100" width="4" height="16" fill="#1B4F8A" />
<text x="212" y="112" font-size="12.5" font-weight="700" fill="#1B4F8A">Free · daily cap resets at 4 a.m.</text>
<text x="12" y="144" font-size="12.5" fill="#23201D">Pickle Plus (US)</text>
<rect x="200" y="132" width="44" height="16" fill="#4E7FA8" />
<text x="250" y="144" font-size="12.5" fill="#4E7FA8">$20</text>
<text x="12" y="176" font-size="12.5" fill="#23201D">Muse Power (US)</text>
<rect x="200" y="164" width="44" height="16" fill="#4E7FA8" />
<text x="250" y="176" font-size="12.5" fill="#4E7FA8">$20</text>
<text x="12" y="208" font-size="12.5" fill="#23201D">Muse Maximum</text>
<rect x="200" y="196" width="220" height="16" fill="#A8BDD2" />
<text x="426" y="208" font-size="12.5" fill="#23201D">$100</text>
<text x="12" y="240" font-size="12.5" fill="#23201D">Pickle Ultra (US)</text>
<rect x="200" y="228" width="440" height="16" fill="#A8BDD2" />
<text x="644" y="240" font-size="12" fill="#23201D">$200</text>
<text x="12" y="266" font-size="12" fill="#8A8378">Pickle's overseas tiers are Plus, Pro ($50), Max ($100) and Ultra. Muse prices are as reported; Meta's own line is "mostly free."</text>
</svg>
<figcaption style="font-size:0.84rem;color:#8A8378;margin-top:6px;">A ₩0 price in Korea isn't generosity, it's strategy. The same company charges up to $200 a month in the US.</figcaption>
</figure>

Pickle is free for every account in Korea and up to $200 a month in the US. A gap of more than 10x on the same service means Korea is being treated as **a market where share has to be bought right now**. The company cited beta-period feedback collection and said paid policy would be announced later. vooy likewise charges ₩0 for base models and core skills, metering tokens only on the newest models. With three free nationwide services arriving in December, picking the moment to start charging will be the hardest decision these two startups face.

The "open platform" both are leaning on isn't a permanent condition either. The history of API openness has traced almost exactly the same curve every time. **Twitter shipped API 1.1 in September 2012 with a 100,000-user token cap on third-party clients resembling its own app, and 11 years later, in February 2023, removed free access altogether and put $100 a month on the basic tier.** **Facebook finished the Graph API v2.0 transition in April 2015, closing the channel through which apps pulled users' friend data, and Reddit's 2023 pricing shut down Apollo, the flagship third-party client, that June** — the developer's calculation came to $20 million a year. The common thread is the sequence: open up to grow an ecosystem, then attach a price once that ecosystem is generating enough traffic to matter. Agents costing ₩0 in Korea and platforms still leaving their doors open are two faces of the same phase.

## Before you hand over the keys — permissions, traces, liability

Practically, there are only four things to check.

**One: where do payment and login credentials live?** Pickle's credential-enclave design got its own teardown in an earlier piece. The point is that all three are built so **the agent never sees the password in the clear** — and if a service can't explain that, don't give it a payment method.

**Two: where does it stop?** All three require user approval at consequential decision points. Pickle shows you the terms and then proceeds; Muse asks before sending mail or buying. vooy's terms permit a setting that skips pre-confirmation, but it varies by account. **None of them promise fully autonomous operation with no human in the loop — and a service that promises that is waving a red flag.**

**Three: it all lands on your account.** A review the agent wrote goes up under your name; an event the agent joined is a record on your account. When a terms violation happens, the party sanctioned is not the agent but the account holder. That's the practical reason to separate what *can* be done from what *may* be.

There's a case showing this isn't an abstract worry. The workforce-analytics firm hiQ Labs built its product by scraping LinkedIn's public profiles, and when LinkedIn demanded it stop in 2017, hiQ sued. And it won — **the Ninth Circuit held twice, in 2019 and 2022, that collecting publicly available data does not violate the Computer Fraud and Abuse Act.** Scraping was not a crime. The business ended there anyway. **In November 2022 the district court found hiQ had breached LinkedIn's terms of use, and in December the parties settled: hiQ permanently ceased scraping, deleted all collected data, source code and algorithms, and paid $500,000.** What the law permits, the terms can still forbid. The rule that governs handing your account to an agent is not criminal law but that platform's terms of service — and the party on the hook for breaching them is not the agent, it's the account that was logged in.

**Four: when the other party is a person, say so.** Calls and messages land with a human on the other end. Automation that conceals being an AI while trying to persuade creates a bigger problem than simply getting caught. This isn't a norm invented this year. **In May 2018 Google demoed "Duplex" in its I/O keynote, with an AI phoning a hair salon and a restaurant to make bookings.** The staff who answered believed they were talking to a person, and it became the most contested demo of that year's I/O. Within days Google reversed course and said Duplex would be designed to disclose that it was an automated voice at the start of the call. Regulation followed: **in February 2024 the US Federal Communications Commission classified AI-generated voices as "artificial" under the Telephone Consumer Protection Act**, putting calls made with such voices without prior consent under the same rules as existing robocalls. "Disclose it" is an argument that ended eight years ago. That, in the end, is why Korea's telcos decided not to answer agent calls.

> Related reading — [How to use OpenAI Dots, and how always-on agents compare](/en/blog/2026-11-12-openai-dots-guide-agent-comparison/) · [Meta Muse: how to use it, what it costs, and when Korea gets it](/blog/2026-09-25-meta-muse-guide-pricing-korea/)

## So what — the winner of this table expires in two weeks

Choosing between the three is simple enough. For work you **haven't decided yet** — where to go, what to buy — vooy's constraint search and comparison is the strength. For work that **only ends on a phone call**, Pickle. And if you have a US account and address, Muse for general-purpose web control. But this conclusion has a short shelf life.

What's actually happening is not a feature race but **a negotiation over access**. Amazon blocked Muse and is now haggling over ad treatment; Korail closed Pickle's KTX booking; the three telcos decided not to answer agent calls. An agent's feature list isn't written by the agent — only as much of it survives as the other side permits. Which is why the three government-program operators, walking in during December with partnerships as their weapon, have a real chance of upending the board. This is a fight won by contract, not by technology.

There are three indicators to watch in 2027. ① **Does Pickle hold its MAU after AI for All launches?** With three free competitors in the field, real utility shows. ② **Does blocking increase or decrease?** If platforms pivot from blocking to paid official APIs, the agent market becomes institutionalised. ③ **Does a standard for agent identity and delegation emerge?** Every block today is justified by "we can't verify it" — the moment a standard solves that, the doors open all at once.

Lay 30 years of precedent on top of each other and this fight always runs through four stages. ① The platform opens up to grow an ecosystem. ② Outside services build businesses on that opening. ③ The platform decides "that's my traffic and their revenue" and closes it. ④ The closed door reopens through litigation or a partnership agreement — this time with a price on it. eBay–Bidder's Edge (2000) stopped at ③; Ryanair–Kiwi (2024) ran all the way to ④; Reddit–Apollo (2023) couldn't afford ④'s price and disappeared. **Korea in November 2026 is at the start of stage ③.** Korail and KakaoTalk have closed, the three telcos have refused calls — but nobody has yet said what it would cost to open up. The moment that price tag appears is the moment this market institutionalises, and the three consortia sitting on that ₩250 billion budget are the ones who bought the price tag in advance, by contract.

One condition, though, is decisively different. **Past blocking targeted someone else's servers.** Bidder's Edge, Kiwi and hiQ all connected from outside on their own IPs, so platforms could block on IP and request patterns alone — blocking never touched their own customers. Now it's the reverse. Agents come in **logged in as you**. For Coupang to block Pickle, it has to block the session of a real paying customer, and there's no way to tell which clicks from one account are human and which are the agent. That's why the telcos' stated grounds were not "terms violation" but **"we can't verify authority and consent."** Past cycles were blocked with technology and fought out in law; in this cycle, **until there's a specification for proving identity and delegation, even the side doing the blocking can't block properly.** That's why indicator ③ above matters most of the three.

So the conclusion of this comparison isn't a feature table. **An agent doesn't get to decide what it can do; only as much survives as the other side permits.** This is a fight won by contract rather than technology, and the user is not the one signing. Convenience scales, and so does liability — which stays with the account holder. This piece doesn't recommend signing up for or paying for anything, and makes no warranty about any service's safety. Before granting permissions, it's worth deciding in advance what you will and won't delegate.

### Sources

1. [vooy official site](https://vooy.com/)
2. [vooy privacy policy](https://vooy.com/ko/docs/privacy/2026-08-11) · [terms of service](https://vooy.com/en/docs/terms/2026-08-11)
3. [vooy on the App Store](https://apps.apple.com/kr/app/vooy/id6800661620)
4. [Meta — Introducing Muse, the world's first personal AI agent built for everyone (2026-09-08)](https://about.fb.com/news/2026/09/introducing-muse-the-worlds-first-personal-ai-agent-built-for-everyone/)
5. [AI Times Korea — Muse evolves into small-business work](https://www.aitimes.kr/news/articleView.html?idxno=42132)
6. [Digital Today — Action-type AI agents spread, third-party integration becomes the issue (2026-11-25)](https://www.digitaltoday.co.kr/news/articleView.html?idxno=717885)
7. [Byline Network — 400,000 users in a month for Pickle, and platforms' deepening dilemma (2026-11-27)](https://byline.network/2026/11/27_2918273/)
8. [NewDaily Biz — Hands-on with the AI assistant Pickle (2026-11-26)](https://biz.newdaily.co.kr/site/data/html/2026/11/26/2026112650113.html)
9. [The Korea Times — Korea to debut gov't-backed AI agents (2026-11-30)](https://www.koreatimes.co.kr/business/companies/20261130/korea-to-debut-govt-backed-ai-agents-heating-up-competition-with-pickle)
10. [Byline Network — Kakao, SKT and KT's three flavours of AI for All, shipping in December (2026-09-04)](https://byline.network/2026/09/0904-6/)
11. [Seoul Shinmun — Kakao, SKT and KT begin building free AI for all citizens (2026-09-04)](https://m.seoul.co.kr/news/economy/2026/09/04/20260904500354)
12. [Digital Times — AI for All moves into calls, search and KakaoTalk](https://www.dt.co.kr/article/12082349)
13. [Digital Today — Korean actionable AI agents spread to handle booking and payments](https://www.digitaltoday.co.kr/en/view/119147/korean-actionable-ai-agents-expand-to-handle-booking-and-payments)
14. [quasa.io — Pickle or vooy: the choice splits between phone calls and constraint search](https://quasa.io/ko/media/pikeulinya-vooynya-jeonhwa-daehaenggwa-jogeon-geomsaegeseo-seontaegi-galrinda)
15. [KnowAI — I tried "Pickle AI," the talk of Korea](https://note.com/teumlab/n/n6e1a9ee398c6?hl=ko)
16. [Pickle help docs — credits and plans](https://pickle.com/help/credits/plans)
17. [vooy terms of service effective 2026-11-20](https://vooy.com/ko/docs/terms/2026-11-11)
18. [Digital Today — vooy's integration list (2026-10-26)](https://www.digitaltoday.co.kr/news/articleView.html?idxno=709632)
19. [SEN TV — SKT finalises its AI for All service name; KT and Kakao file trademarks (2026-11-24)](https://www.sentv.co.kr/article/view/sentv202611240140)
20. [NewDaily Biz — AI for All ships next month (2026-11-27)](https://biz.newdaily.co.kr/site/data/html/2026/11/27/2026112750095.html)
21. [Money Today — the three operators' shared year-end MAU target of 5 million (2026-09-04)](https://www.mt.co.kr/tech/2026/09/04/2026090414491013518)
22. [foxcg — Pickle AI pricing and reset-ticket costs](https://foxcg.com/pickle-ai-pricing-guide)
23. [RFC 9309 — Robots Exclusion Protocol (2022-09)](https://www.rfc-editor.org/rfc/rfc9309.txt)
24. [eBay v. Bidder's Edge (N.D. Cal. 2000)](https://en.wikipedia.org/wiki/EBay_v._Bidder%27s_Edge)
25. [Skift — Ryanair Makes Peace With 2 OTA 'Pirates' (2024-01-30)](https://skift.com/2024/01/30/ryanair-makes-peace-with-2-online-travel-agency-pirates/)
26. [Eric Goldman — Southwest Airlines v. Kiwi.com, analysed (2021-10)](https://blog.ericgoldman.org/archives/2021/10/tos-supports-injunction-against-web-scraping-southwest-airlines-v-kiwi.htm)
27. [Goodwin — Ninth Circuit: Web Scraping Does Not Violate CFAA (2022-04)](https://www.goodwinlaw.com/en/insights/blogs/2022/04/ninth-circuit-web-scraping-does-not-violate-cfaa)
28. [ZwillGen — hiQ v. LinkedIn wrapped up: web scraping lessons learned](https://www.zwillgen.com/alternative-data/hiq-v-linkedin-wrapped-up-web-scraping-lessons-learned/)
29. [TechSpot — Google responds to the Duplex backlash (2018-05)](https://www.techspot.com/news/74582-google-responds-duplex-backlash-ai-voice-system-identify.html)
30. [WSGR — FCC rules AI-generated voices are "artificial" under the TCPA (2024-02-08)](https://www.wsgr.com/en/insights/fcc-rules-ai-generated-voices-are-artificial-under-the-tcpa.html)
31. [TechCrunch — Twitter launches API v1.1 (2012-09-05)](https://techcrunch.com/2012/09/05/twitter-officially-launches-v1-1-of-its-api-developers-have-until-march-5-2013-to-switch)
32. [TechCrunch — Twitter's basic API tier to cost $100 a month (2023-02-08)](https://techcrunch.com/2023/02/08/twitter-says-the-basic-tier-of-its-api-will-cost-100-per-month/)
33. [TechCrunch — Facebook shuts down friend-data API access (2015-04-28)](https://techcrunch.com/2015/04/28/facebook-api-shut-down/)
34. [TechCrunch — Apollo is shutting down (2023-06-08)](https://techcrunch.com/2023/06/08/popular-third-party-reddit-app-apollo-is-shutting-down-as-a-result-of-reddits-new-api-pricing/)
