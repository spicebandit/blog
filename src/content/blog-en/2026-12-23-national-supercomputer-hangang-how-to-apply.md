---
title: "How to Get Time on Korea's Hangang Supercomputer — Fees, Eligibility, Timing"
description: "Korea's 6th national supercomputer went into full service on December 14. Here is what you can apply for today, what KRW 1 million actually buys in node-hours, and what the 5,789 kW on its TOP500 entry costs to run for a year."
pubDate: 2026-12-23T05:29:33+09:00
category: ai
tags: ["supercomputer", "KISTI", "AI infrastructure", "data center power"]
lang: en
koSlug: 2026-12-23-national-supercomputer-hangang-how-to-apply
---

The short answer first. **Korea's 6th national supercomputer, Hangang, entered full service on December 14, 2026.** To get on it you apply for an account through the KISTI National Supercomputing Center site (ksc.re.kr), and there are two doors. One is the **free programs**, awarded through open calls. The other is a **paid account** you simply buy. For paid accounts the standard rate is **KRW 1 million per unit**, and what that million buys is roughly **300 node-hours on the GPU partition**. Divide it down to a single GH200 and you get about KRW 833 per hour.

This is a direct-answer piece on three questions — when can I use it, who qualifies, what does it cost. Then it adds something most coverage skips. With this TOP500 entry, Hangang became **the first Korean national supercomputer with a published measured power figure: 5,789 kW**. So we work out what that number costs over a year, and why the way this machine is cooled connects straight to a utility tariff table.

| Most-searched question | One-line answer |
|---|---|
| When can I use it? | **Full service began December 14, 2026.** The launch ceremony was November 2 at KISTI headquarters in Daejeon |
| Can I apply right now? | Yes — but the **free innovation-support track runs on open calls**, so you wait for the next round. What is open today is a paid account or the beginner program |
| What does it cost? | **KRW 1 million/unit** standard, KRW 700,000 for SMEs, KRW 100,000 for students. One unit = 100 SRU-hours ≈ 300 GPU node-hours |

![A circuit board with a central chip and reflective spheres](https://images.unsplash.com/photo-1782330300716-63c167c5efac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w5NzQ5NjZ8MHwxfHNlYXJjaHwxfHxzdXBlcmNvbXB1dGVyJTIwZGF0YSUyMGNlbnRlcnxlbnwxfDB8fHwxNzk3OTcwMTU3fDA&ixlib=rb-4.1.0&q=80&w=1080)
*Photo by [Brecht Corbeel](https://unsplash.com/@brechtcorbeel?utm_source=spice-bandit-blog&utm_medium=referral) on [Unsplash](https://unsplash.com/photos/a-circuit-board-with-a-central-chip-and-reflective-spheres-55V6Ls6MjiI?utm_source=spice-bandit-blog&utm_medium=referral)*

## When does Hangang open — December 14, and it is already open

Short answer: **it is open.** The Ministry of Science and ICT and the Korea Institute of Science and Technology Information (KISTI) held the launch ceremony on November 2, 2026, at KISTI headquarters in Daejeon. User applications ran September 28 to October 16, a pilot service ran from October 26 through December 13, and **full service started December 14**.

One thing trips people up here. **"Launched" and "you can use it" were different dates.** For six weeks after the November 2 ceremony, only selected researchers had pilot access. Meanwhile the outgoing 5th-generation machine, Nurion, had already been powered down at the end of October.

That gap drew fire in the National Assembly audit. **From November 1 to December 13 — 43 days — Korea effectively had no national supercomputer.** Rep. Choi Hyung-du's office called it "switching off the old machine before the new one was ready," noting that research projects promised a year of support starting in January **lost 61 days** of it. The substitute capacity offered during the gap came to about 340 GPUs — roughly **4%** of Hangang's 8,496.

If you are weighing an application, the practical reading is simple. **Researchers who lost two months this year are likely to be served first in the next allocation.** A new applicant should assume that competition.

## Who qualifies — two free tracks, four paid

Short answer: **there are eligibility rules, but the door is wider than people assume.** Most researchers based in Korea have a route in. What separates free from paid is **not your affiliation but whether you went through review**.

| Type | Program | Eligibility | Cost | Term |
|---|---|---|---|---|
| Free | R&D Innovation Support | Researchers in Korea at **PhD level or equivalent experience** | Free (competitive review) | 1 year, 3 calls per year |
| Free | Beginner | First-time supercomputer users | Free | 3 months, **10 SRU-hours**, no extension |
| Paid | Standard membership | Universities, government bodies, institutes, industry | **KRW 1,000,000/unit** | 1 year |
| Paid | Standard membership (SME) | Small and medium enterprises | **KRW 700,000/unit** | 1 year |
| Paid | Student membership | Undergraduate, master's, doctoral students | **KRW 100,000/unit** | 1 year |
| Paid | Lump-sum membership | Institutions | Annual lump sum under contract | Per contract |

*Source: KISTI National Supercomputing Center, access program guide (ksc.re.kr)*

The operational catch is that **free innovation support is not rolling intake**. It runs as three open calls a year. The 2026 call for the 6th-generation machine was announced September 9, took applications September 28 to October 16, and selected recipients through document screening and a review committee. As of December 23, 2026, **no 2027 call appears in KISTI's notices**. So if you need to run something this week, you have two realistic options.

- **Beginner program** — free, but 10 SRU-hours over three months with no extension. Enough to port code and benchmark it so you can size a real request.
- **Paid account** — buy a unit and go. If you lack research funding, there is a route to request it waived.

## What it costs — what KRW 1 million actually buys

Short answer: **the million buys "100 SRU-hours," and SRU-hours convert differently on every partition.** The same million becomes 1,000 node-hours on CPU, 300 on GPU, and 32 on a large-memory node. Budget without knowing that table and you will be off by a factor of four.

<figure style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px;padding:14px;margin:28px 0;">
<svg viewBox="0 0 680 290" width="100%" height="auto" role="img" aria-label="Horizontal bar chart comparing node-hours purchased by one KRW 1 million unit across partitions: CPU 1000, GPU 300, GPU Fat 120, large memory 32." style="width:100%;height:auto;">
<text x="0" y="22" font-size="17" font-weight="700" fill="#23201D">Same KRW 1 million, a 31x spread by partition</text>
<text x="0" y="44" font-size="12.5" fill="#8A8378">Node-hours per unit (KRW 1 million = 100 SRU-hours)</text>
<line x1="150" y1="60" x2="150" y2="248" stroke="#E5DECF" stroke-width="1"></line>
<text x="0" y="90" font-size="13.5" fill="#23201D">CPU partition</text>
<rect x="150" y="74" width="470" height="30" fill="#A8BDD2"></rect>
<text x="610" y="94" font-size="13.5" font-weight="700" fill="#23201D" text-anchor="end">1,000 node-hours</text>
<text x="0" y="137" font-size="13.5" font-weight="700" fill="#23201D">GPU partition</text>
<rect x="150" y="121" width="141" height="30" fill="#1B4F8A"></rect>
<text x="301" y="141" font-size="13.5" font-weight="700" fill="#1B4F8A">300 node-hours</text>
<text x="0" y="184" font-size="13.5" fill="#23201D">GPU Fat node</text>
<rect x="150" y="168" width="56" height="30" fill="#4E7FA8"></rect>
<text x="216" y="188" font-size="13.5" fill="#23201D">120 node-hours</text>
<text x="0" y="231" font-size="13.5" fill="#23201D">Large memory</text>
<rect x="150" y="215" width="15" height="30" fill="#A8BDD2"></rect>
<text x="175" y="235" font-size="13.5" fill="#23201D">32 node-hours</text>
<text x="150" y="268" font-size="12" fill="#8A8378">0</text>
<text x="620" y="268" font-size="12" fill="#8A8378" text-anchor="end">1,000</text>
</svg>
<figcaption style="font-size:13px;color:#8A8378;margin-top:8px;">Conversion rates per the KISTI Hangang user guide. Fewer node-hours means a more expensive resource. Source: docs-ksc.gitbook.io Hangang user guide</figcaption>
</figure>

Translate that into hourly rates and it gets sharper.

| Partition | Node-hours per unit | Implied rate per node-hour | Note |
|---|---|---|---|
| CPU | 1,000 h | **KRW 1,000** | ~KRW 3.9 per core-hour at 256 cores/node |
| GPU | 300 h | **KRW 3,333** | ~KRW 833 per GH200 at 4 per node |
| GPU Fat | 120 h | **KRW 8,333** | For large GPU-memory work |
| Large memory | 32 h | **KRW 31,250** | For memory-bound work |

*Rates are KRW 1 million divided by each partition's node-hours. Actual billing is in SRU-hours. Source: KISTI Hangang user guide and access program guide*

**KRW 833 per GH200-hour.** Why does that matter? The GPU inside a GH200 is Hopper-class, so H100 is the fair comparison. As of December 2026, median on-demand pricing on commercial GPU clouds runs around $3.9/hour for an H100 and $4.5 for an H200, with hyperscalers reaching roughly $10 (these are aggregator medians, and the spread by provider and contract is wide). At the December 22, 2026 Seoul close of KRW 1,339.3 to the dollar, an H100 runs about **KRW 5,300 an hour**. The national machine's paid rate sits **five to seven times below that**.

They are not the same product, of course. Commercial cloud is on-demand, dedicated, and uncommitted. On Hangang you queue, and your job runs when the scheduler says so. **"Cheap" is not quite right; "cheap if you can absorb the wait" is.**

That price gap is, in fact, why national supercomputing centers exist at all. The 1982 Lax Report in the United States found that supercomputers sat almost exclusively with defense contractors, federal labs, and large corporations, leaving university researchers with no access — and that finding became the basis for the NSF national supercomputing centers founded in 1985. Forty-four years on, the party creating the gap has shifted from defense to hyperscalers. The party locked out is still the universities.

## How to apply — it ends on the website

Short answer: on ksc.re.kr, follow **Apply → Application → select form**. No visit or formal letter required.

1. **Pick your program.** Free (innovation support or beginner) or paid (standard, SME, student, lump-sum). Each has its own form.
2. **Apply for the account at ksc.re.kr.** Even researchers selected through innovation support must file a separate account request. Selection is not account issuance.
3. **Set up OTP.** One-time-password authentication is mandatory for login. The code is issued when your ID is first created, so do not lose that notification.
4. **Connect to a login node.** GPU is `hangang.ksc.re.kr`, CPU is `hangang-cpu.ksc.re.kr`. Only ssh, scp, sftp, and X11 are permitted.
5. **Test on the debug nodes first.** There are 4 CPU and 2 GPU debug nodes. Burning SRUs on a malformed job in the main queue is the most common waste.

Know the storage quotas going in, too. This is where people get stuck.

| Directory | Path | Quota basis | Capacity | File limit |
|---|---|---|---|---|
| Home | /home01 | Per user | 64 GB | 500K |
| Scratch | /scratch | Per group | 80 TB | 5M |
| Apps Data | /appsdata | Per group | 20 TB | 5M |

*Source: KISTI Hangang user guide. **Files untouched for 15 days in /scratch are deleted automatically** — leave results there and they disappear.*

![Close-up of cooling fans in a server room, showcasing technology and efficiency.](https://images.pexels.com/photos/17155843/pexels-photo-17155843.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940)
*Photo by [panumas nikhomkhai](https://www.pexels.com/@cookiecutter) on [Pexels](https://www.pexels.com/photo/fans-in-box-17155843/)*

## 614.7 PF or 342.6 PF — why the numbers diverge

Short answer: **both are right, and they measure different things.** The government's 614.7 petaflops is **theoretical peak (Rpeak)**; the 342.6 petaflops on the TOP500 is **measured Linpack performance (Rmax)**. When you are sizing what your own job will actually get, the measured figure is the one that counts — and it comes to **58%** of the GPU partition's theoretical peak.

It is also worth knowing that the November 2026 TOP500 list carries Hangang as **two separate entries**.

| Listed as | Rank | Cores | Rmax | Rpeak | Power |
|---|---|---|---|---|---|
| HANGANG (GPU) | 12 | 1,700,544 | **342.60 PF** | 588.28 PF | **5,789 kW** |
| HANGANG-CPU | 179 | 204,800 | 12.08 PF | 15.73 PF | — |

*Source: TOP500 November 2026 List, KISTI Supercomputing Center*

That resolves the missing 10 petaflops people keep stumbling over. Add the two Rpeak figures and you get 604.01 PF, about 10.7 PF short of the government's 614.7 — and **the difference is the 160 H200s that were never submitted to the TOP500.** An H200 SXM delivers 67 teraflops of FP64 tensor performance, so 160 of them come to 10.72 PF. 604.01 + 10.72 = **614.73 PF**, matching the official figure exactly. The numbers are not inconsistent; they simply count different parts of the machine.

On measured performance Hangang ranks **12th in the world**, and 8th on HPCG — the highest placement among new entrants. The build splits in two. The GPU side is an **HPE Cray EX254n** pairing NVIDIA Grace 72-core CPUs with GH200 superchips over Slingshot 400: 2,084 GPU nodes at four GH200s each gives 8,336, and adding 160 H200s produces the official count of 8,496. The CPU side is listed separately as an **HPE Cray EX4252** — 800 dual-socket AMD EPYC 9745 (128-core) nodes, 204,800 cores.

## 5,789 kW — a year of electricity for one machine

This is the part most coverage leaves out. The TOP500 entry published Hangang's **measured power draw: 5,789 kW**, or 5.8 MW. Against the [threshold at which Korean data centers trigger grid-impact review](/blog/2026-11-30-grid-impact-assessment-75-datacenter-9mw/) — 75 MW and above — that is small. For a single piece of research equipment, it is the contracted load of a mid-sized industrial plant.

Scale it to a year. State the assumption first: **TOP500 power is measured while the Linpack benchmark runs, so it is effectively near peak load.** Average utilization across a year is lower, which makes the figures below an **upper bound**.

- Annual IT load: 5,789 kW × 8,760 h = **about 50.7 GWh**
- At PUE 1.15, including cooling and distribution: **about 58.3 GWh**
- At Korea's average industrial tariff of KRW 181.9/kWh: **about KRW 10.6 billion a year**

<figure style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px;padding:14px;margin:28px 0;">
<svg viewBox="0 0 680 300" width="100%" height="auto" role="img" aria-label="Bar chart comparing Hangang annual electricity use and cost by cooling efficiency. At Nurion-level PUE 1.35 it would be 68.5 GWh and KRW 12.4 billion; at Hangang PUE 1.15 it is 58.3 GWh and KRW 10.6 billion." style="width:100%;height:auto;">
<text x="0" y="22" font-size="17" font-weight="700" fill="#23201D">What the cooling change bought: KRW 1.8bn a year (lower is better)</text>
<text x="0" y="44" font-size="12.5" fill="#8A8378">Upper-bound estimate, 5,789 kW measured draw run year-round</text>
<line x1="60" y1="235" x2="650" y2="235" stroke="#E5DECF" stroke-width="1"></line>
<rect x="110" y="88" width="120" height="147" fill="#A8BDD2"></rect>
<text x="170" y="112" font-size="14" font-weight="700" fill="#23201D" text-anchor="middle">68.5GWh</text>
<text x="170" y="134" font-size="13" fill="#23201D" text-anchor="middle">~KRW 12.4bn</text>
<text x="170" y="256" font-size="13.5" fill="#23201D" text-anchor="middle">PUE 1.35</text>
<text x="170" y="276" font-size="12.5" fill="#8A8378" text-anchor="middle">Nurion level (indirect liquid)</text>
<rect x="400" y="110" width="120" height="125" fill="#1B4F8A"></rect>
<text x="460" y="134" font-size="14" font-weight="700" fill="#FAF6EE" text-anchor="middle">58.3GWh</text>
<text x="460" y="156" font-size="13" fill="#FAF6EE" text-anchor="middle">~KRW 10.6bn</text>
<text x="460" y="256" font-size="13.5" font-weight="700" fill="#1B4F8A" text-anchor="middle">PUE 1.15</text>
<text x="460" y="276" font-size="12.5" fill="#8A8378" text-anchor="middle">Hangang (96% direct liquid)</text>
<text x="280" y="180" font-size="13.5" font-weight="700" fill="#23201D">−10.1GWh</text>
<text x="280" y="200" font-size="12.5" fill="#8A8378">≈ −KRW 1.8bn/yr</text>
</svg>
<figcaption style="font-size:13px;color:#8A8378;margin-top:8px;">Costs are converted at the average industrial tariff of KRW 181.9/kWh as a reference and may differ from the tariff actually applied. Sources: TOP500 (power), MSIT (PUE), Ministry of Climate, Energy and Environment (tariff)</figcaption>
</figure>

Hangang uses **direct liquid cooling**, pulling heat off the chips with water, and liquid accounts for **96%** of total cooling. That brought PUE down from Nurion's roughly 1.35 to about **1.15**. At Nurion-level efficiency the same IT load would have drawn 68.5 GWh a year, which means **the cooling redesign is worth about KRW 1.8 billion annually**. In the operating budget of a KRW 448.3 billion machine, that is not a rounding error.

The government put the saving at **around KRW 3 billion** a year at the launch ceremony. That is roughly KRW 1.2 billion above the figure here, and the gap comes down to which tariff and which utilization you assume. The numbers above are deliberately conservative — average industrial tariff, full load year-round. If you saw the KRW 3 billion figure elsewhere, just know **the two were not calculated the same way**.

Per watt, Hangang's position is clearer still. Divide measured performance by measured power and you get **59.2 gigaflops per watt**. Run the same arithmetic across the top of the list and Hangang comes **fifth among TOP500 leaders that publish a power figure** — behind HPC7 (65.4), JUPITER Booster (63.3), Alps (61.0), and El Capitan (60.9), and comfortably ahead of its immediate neighbors LUMI (53.4) and Leonardo (32.2). The Green500, which ranks efficiency alone, is topped by KAIROS at 73.28 — but that list is dominated by far smaller systems.

<figure style="background:#FAF6EE;border:1px solid #E5DECF;border-radius:8px;padding:14px;margin:28px 0;">
<svg viewBox="0 0 680 358" width="100%" height="auto" role="img" aria-label="Bar chart of performance per watt for leading TOP500 systems: HPC7 65.4, JUPITER Booster 63.3, Alps 61.0, El Capitan 60.9, Hangang 59.2, LUMI 53.4, Leonardo 32.2 gigaflops per watt." style="width:100%;height:auto;">
<text x="0" y="22" font-size="17" font-weight="700" fill="#23201D">Performance per watt — GFLOPS/W (higher is better)</text>
<text x="0" y="44" font-size="12.5" fill="#8A8378">TOP500 Nov 2026 Rmax divided by measured power. Systems without published power excluded</text>
<line x1="150" y1="60" x2="150" y2="320" stroke="#E5DECF" stroke-width="1"></line>
<text x="0" y="88" font-size="12.5" fill="#23201D">HPC7 (#6)</text>
<rect x="150" y="72" width="467" height="26" fill="#4E7FA8"></rect>
<text x="624" y="91" font-size="12.5" fill="#23201D">65.4</text>
<text x="0" y="124" font-size="12.5" fill="#23201D">JUPITER (#5)</text>
<rect x="150" y="108" width="452" height="26" fill="#4E7FA8"></rect>
<text x="609" y="127" font-size="12.5" fill="#23201D">63.3</text>
<text x="0" y="160" font-size="12.5" fill="#23201D">Alps (#10)</text>
<rect x="150" y="144" width="436" height="26" fill="#4E7FA8"></rect>
<text x="593" y="163" font-size="12.5" fill="#23201D">61.0</text>
<text x="0" y="196" font-size="12.5" fill="#23201D">El Capitan (#2)</text>
<rect x="150" y="180" width="435" height="26" fill="#4E7FA8"></rect>
<text x="592" y="199" font-size="12.5" fill="#23201D">60.9</text>
<text x="0" y="232" font-size="13" font-weight="700" fill="#1B4F8A">Hangang (#12)</text>
<rect x="150" y="216" width="423" height="26" fill="#1B4F8A"></rect>
<text x="580" y="235" font-size="13" font-weight="700" fill="#1B4F8A">59.2</text>
<text x="0" y="268" font-size="12.5" fill="#23201D">LUMI (#11)</text>
<rect x="150" y="252" width="381" height="26" fill="#A8BDD2"></rect>
<text x="538" y="271" font-size="12.5" fill="#23201D">53.4</text>
<text x="0" y="304" font-size="12.5" fill="#23201D">Leonardo (#13)</text>
<rect x="150" y="288" width="230" height="26" fill="#A8BDD2"></rect>
<text x="387" y="307" font-size="12.5" fill="#23201D">32.2</text>
<text x="150" y="340" font-size="12" fill="#8A8378">0</text>
<text x="650" y="340" font-size="12" fill="#8A8378" text-anchor="end">70 GFLOPS/W</text>
</svg>
<figcaption style="font-size:13px;color:#8A8378;margin-top:8px;">Calculated figures, limited to leading TOP500 systems that publish measured power. Source: TOP500 November 2026</figcaption>
</figure>

## April 2027, when that electricity bill changes again

One more thing lands on top. On December 22, 2026, the cabinet approved a **regional industrial electricity tariff**. From April 1, 2027, Korea's 228 municipalities outside Jeju are sorted into 11 zones, with rates falling the farther you are from the capital region. The average industrial tariff drops from KRW 181.9/kWh to **KRW 172.9 — a KRW 9 average cut** — easing industry's bill by roughly KRW 2.5 trillion a year.

Hangang sits in **Daejeon**. The central zone covering Daejeon and the Chungcheong provinces gets a cut of **KRW 9.5 to 13.5 per kWh**. Apply that to the figures above and Hangang's annual electricity bill falls by roughly **KRW 600–800 million**, assuming identical utilization. One caveat belongs here: the regional tariff applies to the industrial (A) and industrial (B) classes, and it is not public which class a government-funded institute like KISTI actually falls under. Treat the figure as "this is the order of magnitude at industrial rates."

The southern zone covering Gyeongsang and Jeolla drops 12.4 to 16.4, and regions retiring coal plants get another KRW 1 on top, for a maximum cut of **KRW 17.4**. Which means that from now on, the question of where to site national compute has **a tariff table as one of its variables**.

This is not a small shift. It means that on top of [grid capacity already dictating where Korean AI data centers can go](/en/blog/2026-06-23-korea-ai-datacenter-outlook/), **a second axis — price differentiation — has been layered on**. The National AI Computing Center now under construction for 2028 completion (15,000 GPUs, KRW 2.5 trillion) will begin operating under this new table.

## Is there enough capacity — read the allocation table first

Short answer: **it depends entirely on which box your field falls into.** The government plans to split Hangang's compute **30% to national strategic programs, 55% to R&D innovation, and 15% to industrial innovation**.

| Allocation | Share | For |
|---|---|---|
| National strategic programs | 30% | K-Moonshot and similar strategic research, foundation model development |
| R&D innovation | 55% | General R&D at universities and government institutes |
| Industrial innovation | 15% | Corporate R&D |

*Source: Ministry of Science and ICT; National Assembly Budget Office analysis*

The National Assembly Budget Office raised two objections. First, the **demand survey behind the plan drew a 1.1% valid response rate** — 1,263 valid responses against an estimated user base above 110,000. The evidentiary base for the split is thin. Second, the 30% reserved for strategic programs may be "excessive relative to actual research demand," citing the record that **strategic programs accounted for just 4.35% of actual usage on Nurion**. The audit separately noted that neither the body selecting recipients for that 30% nor its allocation criteria could be verified from submitted documents.

This fight is not uniquely Korean. Europe answered the same question with **a ceiling**. EuroHPC created a distinct access mode for AI and data-intensive applications — the one that takes foundation model and generative AI training — and capped it at **20% of available time on AI-accelerated systems**. Before arguing whether Hangang's 30% is too much or too little, note that Europe chose first to write the number into a document. What the Budget Office objected to is less the 30% itself than the fact that **no document explains how the 30% was arrived at**.

KISTI reads it the other way. The institute argues that "even the 30% allocated to strategic research falls short of real demand," and says it will adjust "flexibly" as operating data and demand shift. Alongside that sits a separate criticism: the policy of supporting foundation model development while excluding general AI training still has **no clear line between the two**.

For an applicant, the conclusion reads like this. **Writing "we will run AI training" as your purpose may not clear review.** That is exactly where the criteria are unsettled right now. It is safer to state explicitly whether model development is itself the research object, or whether the model is a computational tool.

## Thirty-eight years, from 2 gigaflops to 342 petaflops

A closing piece of context. Korea's national supercomputing began on December 6, 1988, at the KAIST Systems Engineering Center in Hongneung. The first machine, a **Cray-2S**, had four CPUs, 1 GB of memory, and **0.002 teraflops**. The following year it tracked the path of **Typhoon Vera in September 1989**, and that is when the public learned what such a machine was for.

Why 1988 in particular? High-performance computers were not something you could simply buy. From 1984 the United States ran a "Supercomputer Safeguard Plan" restricting exports to nearly every country except Japan and Canada, and the 1988 Omnibus Trade Act went so far as to write a separate statutory definition of an export-licensable supercomputer. Korea signed a memorandum of understanding with Washington on strategic goods and technology protection, and put COCOM-style import verification and delivery checks in place, in 1987 — just before the purchase. **The price paid ahead of the $26 million machine was admission into the control regime.**

| Generation | Year | System | Performance (TFlops) |
|---|---|---|---|
| 1st | 1988 | Cray-2S | 0.002 |
| 2nd | 1993 | Cray C90 | 0.015 |
| Supplementary | 1997 | Cray T3E | 0.115 |
| 3rd | 2001–2003 | NEC SX-5/6 → IBM p690+ | 0.240 → 3.699 |
| 4th | 2009 | Tachyon2 (SUN Blade 6275) | 300 |
| 5th | 2018 | Nurion (Cray CS500) | 25,700 |
| 6th | 2026 | **Hangang (HPE Cray EX254n)** | **614,700 (theoretical)** |

*Source: KISTI National Supercomputing Center history (ksc.re.kr/eng/about/history), MSIT. The 4th generation came in stages: Tachyon1 (28.2 TF) and Gaia1 (5.9 TF) in 2008, Tachyon2 (300 TF) and Gaia2 (30.7 TF) in 2009.*

That is a 300-million-fold gain in theoretical performance over 38 years. But the more telling thing in this table is not the performance column — it is **the marks left by four architectural overhauls**. The first two machines (Cray-2S, C90) were **vector systems**: four CPUs, with vector operations funneled through them, pushing a small number of processors to their limit. The jump to **massive parallelism** came with the Cray T3E in 1997, and through Tachyon the unit of performance became how many nodes you had bolted together. Nurion (2018) ran not on CPUs but on Intel's Xeon Phi **many-core accelerators**. And the 6th generation moved to **GPUs**.

There is a painful footnote on Nurion. In 2018, the year Nurion first entered the TOP500 at 11th, Intel announced the end of Xeon Phi (Knights Landing) that same summer — last order date August 31, 2018 — and its successor, Knights Hill, had already been cancelled back in November 2017. **The architecture Korea bet a national supercomputer generation on was a line its vendor abandoned the year the machine went live.** Which is why the 6th generation's move to GPUs reads less like following a trend and more like having no alternative.

So the arguments around Hangang — the 43-day gap, the 30% reserved allocation, whether AI training qualifies — converge on one question. But framing it as "a pure-science facility being colonized by AI" gets it wrong. **This machine was never only about science, not even in 1988.** The first system ran vehicle crash analysis for Kia, Daewoo, and Ssangyong, and continental-shelf oil exploration for the Korea Petroleum Development Corporation, alongside those typhoon tracks. Industrial use was there from the start.

What changed is not the purpose but **the size of a single job**. No amount of 1988 crash analysis could occupy an entire vector machine; a 2026 foundation model training run can hold all 8,496 GPUs for weeks. That is why the allocation table wobbles. **The moment one user can demand the entire shared facility, the phrase "sharing it" means something different.** In front of a machine now being wired up for quantum integration in 2027, that is why writing down the allocation criteria looks more urgent than the performance figure.

## Checklist before you apply

Whether you are waiting for the next call or buying a paid account today, five lines will keep you out of trouble.

1. **Decide whether your work is CPU or GPU first.** The same KRW 1 million is 1,000 node-hours in one case and 300 in the other.
2. **Set expectations against measured performance (342.6 PF), not theoretical peak (614.7 PF).** Measured is 58% of the GPU partition's peak.
3. **Free innovation support runs on open calls.** No 2027 call is visible as of this writing. If you need capacity now, that means the beginner program (10 SRU-hours) or a paid account.
4. **/scratch deletes files untouched for 15 days.** Plan where results go before you apply.
5. **Do not write only "AI training" on the form.** The line between supported foundation model development and excluded general AI training is still unclear.

If you watch the power side, there is one more line. **A single 5.8 MW research machine carries an electricity bill of around KRW 10 billion a year, and KRW 1.8 billion of that turned on the cooling design alone.** As for which number matters second-most in any AI infrastructure conversation after the silicon — this machine answers that fairly honestly.

---

**Sources**
- TOP500, [November 2026 List](https://www.top500.org/lists/top500/list/2026/11/) and [KISTI Supercomputing Center](https://top500.org/site/50103/) — rank, measured performance, measured power
- KISTI National Supercomputing Center, [access program guide](https://www.ksc.re.kr/jwsc/jwjgan) · [Hangang user guide](https://docs-ksc.gitbook.io/hangang-user-guide/system/user-experience) — fees, SRU conversion, node configuration, storage quotas
- Ministry of Science and ICT, [National Supercomputer No. 6 'Hangang' enters full operation](https://www.korea.kr/briefing/pressReleaseView.do?newsId=156787521) (press release, 2026-11-02) — specifications, PUE, service start date
- National Assembly Budget Office and audit findings (Segye News Agency, [2026-10](https://www.segyenewsagency.com/news/articleView.html?idxno=643137); TechM, [2026-11](https://www.techm.kr/news/articleView.html?idxno=157486)) — 43-day gap, allocation, survey response rate
- Ministry of Climate, Energy and Environment, regional industrial tariff announcement (Newspim, [2026-12-22](https://www.newspim.com/news/view/20261222000459)) — April 2027 start, zone-by-zone cuts, average tariff
- Green500, [November 2026](https://top500.org/lists/green500/2026/11/) — efficiency comparison baseline
- KISTI Science Scent, [A history of Korea's national supercomputers](https://www.etnews.com/20240303000020) and [KSC history](https://www.ksc.re.kr/eng/about/history) — generations 1–5, the 1989 Typhoon Vera forecast, industrial use
- The Register, [Intel kills Xeon Phi Knights Hill](https://www.theregister.com/on-prem/2017/11/16/intel-drags-xeon-phi-knights-hill-chips-out-back-two-shots-heard/554847) (2017-11-16) — the end of Nurion's architecture
- EuroHPC JU, [Access Policy](https://www.eurohpc-ju.europa.eu/document/download/a473e939-1131-4a75-bf0b-4d8659d6bce0_en?filename=EuroHPC+JU+-+Access+Policy_April2025.pdf) (2025-04) — 20% cap on the AI and data-intensive access mode
- NVIDIA, [H200 datasheet](https://www.nvidia.com/en-us/data-center/h200/) — 67 TFLOPS FP64 tensor, the basis for the 614.7 PF reconciliation
