// The chats shown on the homepage. components/ChatDemo.tsx plays them.
// Markets, Stocks and Crypto are our own posts, shortened. No member messages. News is an example built from real events.
// To change a chat, edit the lists below: each message has a time, its lines, and what it means in plain English.
// Days are kept as a record and aren't shown: each thread goes by its title. Times show only when a thread is one day long.

type Msg = [time: string, lines: string[], title: string, means: string];
type Story = { name: string; days: [day: string, messages: Msg[]][] };
type Chat = { id: string; name: string; about: string; sub: string; link: [href: string, text: string]; stories: Story[] };

const CHATS: Chat[] = [
  {
    id: "news",
    name: "News",
    about: "Headlines, data and central bank decisions as they happen.",
    sub: "Example of the feed",
    link: ["/learn/inflation-and-cpi", "What the inflation numbers mean"],
    stories: [
      {
        name: "Jobs data",
        days: [["Friday 2 October", [["13:30", ["<b>US jobs report</b>", "Jobs added: 29,000<br>Forecast 90,000, previous 162,000"], "A surprise number", "This is non-farm payrolls, the monthly count of US jobs. It came in far below the forecast, which made another rate rise less likely, and gold jumped within minutes."]]]],
      },
      {
        name: "Earnings",
        days: [["Tuesday 20 October", [["21:06", ["<b>SpaceX third-quarter revenue: $14.58bn</b>, against $12.87bn expected."], "Earnings", "Every three months, companies report what they made. What moves the shares is the gap between the result and what was expected."]]]],
      },
      {
        name: "Central banks",
        days: [
          ["Wednesday 28 October", [["18:00", ["<b>The Federal Reserve holds US interest rates.</b>"], "A rate decision", "The Fed sets interest rates in the US. Higher rates tend to lift the dollar and slow spending, so shares, gold and currencies all watch this one."]]],
          ["Tuesday 10 November", [["13:30", ["<b>US inflation (CPI)</b>", "Monthly rise: 0.4%<br>Forecast 0.3%, previous 0.6%"], "Inflation", "CPI tracks the price of everyday things. A number above the forecast usually means interest rates stay higher for longer."]]],
        ],
      },
      {
        name: "Breaking news",
        days: [
          ["Thursday 19 November", [["16:49", ["<b>Anthropic opens at $111.50 on its first day of trading</b>, up 34% from its $83 offer price."], "A big listing", "The first price it trades at, next to the price the shares were sold at. The gap shows how much demand there is on day one."]]],
          ["Friday 20 November", [["19:10", ["<b>Bitcoin falls below $58,000</b>"], "A level that matters", "That was around the summer’s low. A week earlier, our Crypto chat had already said to expect a new low, below $60,000."]]],
          ["Monday 23 November", [["13:57", ["<b>Nvidia reinstates Jensen Huang as chief executive</b>, effective immediately."], "News that moves everything", "Nvidia is such a big part of the stock market that news about one company can move the whole index. You get it on your phone, not on the evening news."]]],
        ],
      },
      {
        name: "The calendar",
        days: [["Wednesday 23 December", [["07:00", ["<b>Today’s calendar</b>", "13:30 US core PCE, monthly<br>Forecast 0.2%, previous 0.3%", "13:30 US final GDP, quarterly<br>Forecast 4.3%, previous 4.3%"], "The day ahead", "The calendar arrives at 7am, so you know what’s coming. “Forecast” is what economists expect. Prices move when the real number is different."]]]],
      },
    ],
  },
  {
    id: "markets",
    name: "Markets",
    about: "FX, gold and indices: daily ideas with key levels, and the 8am briefing.",
    sub: "Real posts, shortened",
    link: ["/learn/stop-loss-and-take-profit", "Stop loss and take profit explained"],
    stories: [
      {
        name: "The Iran war",
        days: [
          ["Sunday 1 March", [["19:09", ["Increasing global tensions will mean a LOT of EVENT BASED price action.", "Focusing on XAU and US500 this week mainly.", "I am expecting escalation come the following days"], "The view for the week", "XAU is gold. US500 is the S&amp;P 500, America’s 500 biggest companies. Before the week started, we said what we expected and what we’d be trading."]]],
          ["Monday 2 March", [["21:24", ["<b>TRADE</b>", "taken a swing SHORT on US500 to hold into ASIA session", "looking to swing down into 6790s again"], "Going short", "A short makes money when the price falls. We thought the war would hit shares, so we went short that evening and held it overnight."]]],
          ["Tuesday 3 March", [["09:42", ["full TP✅"], "Target hit", "TP is take profit: the price where we planned to get out. The S&amp;P 500 was there by the next morning."]]],
        ],
      },
      {
        name: "Fed day",
        days: [
          ["Wednesday 16 September", [["17:45", ["<b>Gameplan for today most likely is</b>", "0 BPS - Long everything on announcement and sell on speech", "25 BPS - Long post announcement, sell on speech", "50 BPS - Sell on announcement"], "A plan for every outcome", "BPS are basis points: 25 is a quarter of a percent. Over an hour before the Fed’s decision, we wrote down what we’d do for each result."]]],
          ["Thursday 17 September", [["15:24", ["great sell on speech yday where we secured 800+pips, happy to see a lot of you profit."], "How it played out", "The Fed raised rates by 25 basis points, and gold fell by more than $100 within an hour. In gold a pip is 10 cents, so 800 pips is an $80 move."]]],
        ],
      },
      {
        name: "US jobs day",
        days: [
          [
            "Friday 2 October",
            [
              ["12:25", ["<b>EXPECTING A LOWER THAN FORECASTED READING</b>", "Will take small XAU long post news wick, today I believe DXY will take a sell off."], "Our view, before the number", "DXY is the US dollar. Weak jobs data usually pulls the dollar down and lifts gold, so the plan was to buy gold."],
              ["13:28", ["Entering small longs here, keep very low risk", "Significantly below = Long<br>Significantly above = Short"], "Small size, clear rules", "We kept the trade small because news moves fast, and said what we’d do whichever way the number went."],
              ["13:30", ["Taken full profits"], "Out within minutes", "The report showed 29,000 new jobs against a forecast of 90,000. Gold jumped, and we took the profit straight away."],
            ],
          ],
        ],
      },
      {
        name: "The Nvidia shock",
        days: [
          ["Thursday 12 November", [["14:14", ["<b>US500 SELL</b>", "ENTRY CMP - 7610<br>SL 7660<br>TP 7400 and below"], "Trading the whole market", "Nvidia’s chief executive had just resigned. Nvidia is such a big part of the S&amp;P 500 that we shorted the index itself. CMP means the current market price."]]],
          ["Friday 20 November", [["11:18", ["Market has been bearish since we said"], "A week later", "Bearish means falling. The S&amp;P 500 had reached our 7,400 target in five days and carried on down."]]],
        ],
      },
      {
        name: "A gold trade",
        days: [
          [
            "Thursday 17 December",
            [
              ["13:42", ["<b>XAU BUY</b>", "ENTRY 3667<br>SL 3659<br>TP 3690+"], "The full plan, in four lines", "Buy gold at 3,667. If it falls to 3,659 the stop loss (SL) gets us out, so we know the risk before we start. The target (TP) is 3,690."],
              ["14:18", ["60pips up, take partials"], "Banking some profit", "Partials means selling part of the trade to lock in some profit, and letting the rest run."],
              ["14:40", ["80pips up, holding til this breakout"], "Why we’re still in", "A breakout is when the price pushes past a level it has struggled to pass. We were waiting for that before closing."],
              ["17:01", ["We have hit TP"], "Target reached", "Gold got to the price we’d named at the start."],
              ["17:01", ["Closed full for 210pips"], "Start to finish", "The whole trade took just over three hours. A pip in gold is 10 cents, so 210 pips is a $21 move."],
            ],
          ],
        ],
      },
    ],
  },
  {
    id: "stocks",
    name: "Stocks",
    about: "Stock picks with the full thesis, plus earnings.",
    sub: "Real posts, shortened",
    link: ["/learn/support-and-resistance", "Support and resistance explained"],
    stories: [
      {
        name: "Teradyne",
        days: [
          ["12 June 2025", [["16:32", ["<b>STARTED A NEW POSITION IN TERADYNE INC $TER</b>", "FIRST BUYS @ 86.02", "targeting ATH and more, 3-5 year trade, long term", "semi conductors + robotics is a recipe for success."], "The idea", "Teradyne makes the machines that test computer chips, and it makes robots too. We thought both would grow. ATH means all-time high."]]],
          ["27 October 2025", [["13:22", ["$86 -&gt; $148, holding for 300-400+ in the future."], "Staying in", "It was up by more than 70%. Our reason for buying hadn’t changed, so we kept holding and said where we thought it could go."]]],
          ["18 February 2026", [["14:48", ["Happy with $TER performance, cutting 75% of the bag, and will rotate into something new❤️"], "Taking most of the profit", "“The bag” is our holding. With the shares above $300, we sold three-quarters of it and kept the rest."]]],
          ["2 June 2026", [["14:06", ["Fully out of $TERADYNE.", "around $405 average sell price."], "The finish", "A year after buying at $86, we’d sold the last of it at around $405."]]],
        ],
      },
      {
        name: "AMD",
        days: [
          ["Wednesday 4 November", [["16:03", ["<b>SPOT LIMIT BUY $AMD</b>", "CMP (25%) &amp; limit orders set for $420 (50% size) &amp; $380 (25%)", "AMD hasn’t broken market structure and reacted very positively to the earnings yesterday, which is a signal to me that the market wants to own this stock when the AI trade flips"], "Naming our price", "A limit order only buys at the price you choose. We bought a quarter at the current price (CMP) and set orders lower down for the rest, with the reason why."]]],
          ["Thursday 5 November", [["14:59", ["AMD SPOT LIMIT hit<br>$423 ✅"], "The order fills", "The next day AMD dropped to the price we’d picked, and our biggest order went through."]]],
          ["Friday 6 November", [["15:50", ["Solid bounce on AMD", "TP target for this is top of the range around $580"], "The target", "AMD had been moving between about $400 and $580. We’d bought near the bottom, so we aimed for the top."]]],
          [
            "Wednesday 11 November",
            [
              ["11:51", ["420 -&gt; 550 is a clean 25% in a few days, would rather hold more cash here."], "Taking profit", "We’d had most of the move we wanted, so we sold most of the position and kept the cash ready for the next idea."],
              ["17:46", ["AMD $560 ✅", "Just thought I’d give a trade breakdown and why I took it.", "There was a clear deviation above $580 and a close back below meant we would test the bottom of the range at around $400-410. As soon as we tagged that level we saw a lot of strength"], "The lesson", "Afterwards we explain why we took the trade, so you can spot the same pattern yourself."],
            ],
          ],
        ],
      },
      {
        name: "Cloudflare",
        days: [
          [
            "Friday 6 November",
            [
              ["13:37", ["<b>Starting a position in $NET</b>", "AI lowers the cost of attacking and raises the cost of defending.", "This makes security a non-discretionary spend. Companies cut marketing budgets in downturns, but they rarely cut firewalls.", "TIMEFRAME 6-8 MONTHS<br>TARGET $430+<br>INVALIDATION ON ANY SORT OF HACK/EXPLOIT"], "The thesis", "$NET is Cloudflare, which protects websites from attacks. A thesis is the full case: why we like it, how long for, the target, and what would change our mind."],
              ["14:32", ["Market open entered me @ 271"], "Our price", "US shares start trading at 2.30pm UK time. We’d expected to pay around $290 and got in at $271."],
            ],
          ],
          ["Wednesday 11 November", [["15:00", ["$NET up almost 20%🔥", "Closing out 25% of the position here just to lock in profits"], "Locking some in", "Up almost 20% in three trading days, so we sold a quarter and kept the rest."]]],
          ["Thursday 3 December", [["14:54", ["Filled @ 369 for sell."], "Selling into strength", "Cloudflare was now 36% above our price. We sold another slice on the way up."]]],
          ["Friday 4 December", [["20:50", ["$NET $385"], "Still holding", "We’d kept part of it, so we were still in for the next leg up. It has since closed at $397."]]],
        ],
      },
      {
        name: "SpaceX",
        days: [
          ["Wednesday 14 October", [["00:28", ["Looking to add some $SPCX tomorrow.", "Thesis remains the same, huge news with their introduction to the mobile network game, challenging giants like T Mobile etc."], "Why we like it", "$SPCX is SpaceX. We think its satellites can take on the big phone networks, which makes it more than a rocket company."]]],
          ["Monday 2 November", [["15:08", ["<b>SPCX BUY @ 139.30</b>", "This is me done in terms of SPCX buying for now; remaining capital will be used if we see sub 120."], "Keeping money back", "We don’t buy everything at once. We said in advance what price would make us buy more: anything under $120."]]],
          ["Wednesday 25 November", [["15:07", ["Have picked up $SPCX here."], "The price arrives", "Three weeks later SpaceX fell below $120. We bought at $114, as we’d said we would."]]],
          ["Monday 30 November", [["22:18", ["SPCX 138 after 114 buys"], "Five days later", "From $114 to $138 is a 21% rise."]]],
          ["Tuesday 1 December", [["15:12", ["Taken some P on these 114 buys"], "Banking some", "P is profit. We took some on the shares bought at $114, and kept our long-term holding."]]],
          ["Tuesday 15 December", [["15:08", ["$SPCX 150 at open"], "The bigger picture", "SpaceX is an idea we’ve given two to three years. Buying the dip at $114 made our average price better."]]],
        ],
      },
      {
        name: "The neocloud short",
        days: [
          ["Friday 13 November", [["13:58", ["These commitments to other companies in the AI space may slowly falter, and we can see the impacts of that speculation with $CRWV price action"], "Joining the dots", "Nvidia’s chief executive had just resigned. Neoclouds are firms that rent out AI computing power, and Nvidia had backed many of them. We thought they’d feel it next."]]],
          ["Monday 7 December", [["14:22", ["<b>SHORT</b>", "$NCLD/$NBIS/$CRWV", "ENTRY CMP<br>TP 7-10% move<br>SL 4%"], "The short", "We went short, so we’d gain if they fell. The plan: take profit after a 7 to 10% move, and get out if they rose by 4%."]]],
          ["Monday 14 December", [["14:37", ["Closed CRWV out pre market @ 40.7"], "The result", "$CRWV is CoreWeave. It had fallen by about 12% in a week, further than our target."]]],
        ],
      },
    ],
  },
  {
    id: "crypto",
    name: "Crypto",
    about: "Market updates, key levels and the news behind the moves.",
    sub: "Real posts, shortened",
    link: ["/learn/bitcoin-and-the-halving", "Bitcoin and the halving explained"],
    stories: [
      {
        name: "Hyperliquid",
        days: [
          ["10 October 2025", [["16:47", ["Picked up some $HYPE.", "Will be DCAing down."], "Buying in steps", "$HYPE is Hyperliquid. DCA means buying a bit at a time. Crypto crashed that night, and we carried on buying at $27 to $33."]]],
          ["26 May 2026", [["03:01", ["$HYPE @ $64 ATH🔥", "Insane hold from our $27-33 buys during the October crash."], "Patience", "About double what we paid, seven months later. ATH means all-time high."]]],
          ["21 August 2026", [["14:30", ["Shaving 30% off $HYPE, rotating profits into stock portfolio."], "Moving the profit", "We sold just under a third at around $75 and put the money into shares. We plan crypto and stocks together."]]],
        ],
      },
      {
        name: "Zcash",
        days: [
          ["Friday 5 June", [["13:28", ["Scooping $ZEC here @ $310<br>SL $245"], "Buying a sharp fall", "Zcash had halved in two days. We bought at $310, with a stop loss at $245 so the risk was set from the start."]]],
          ["Sunday 7 June", [["16:15", ["Up 40%, cutting🤗"], "Out two days later", "The bounce came quickly, so we took the profit."]]],
        ],
      },
      {
        name: "NEAR",
        days: [
          ["Thursday 17 September", [["11:40", ["Also bought a bag of NEAR", "The thesis is that to store ZEC in the shielded pool you have to use NEAR intents. And now that the new Tachyon upgrade for ZEC is coming soon this will further drive up NEAR volumes.", "Looking for $6/7 for this trade but have an invalidation below $2.2"], "The thesis", "Zcash (ZEC) was getting busier, and NEAR earns fees when people move money into it. So we bought NEAR as well. Invalidation is the price that would tell us we’re wrong."]]],
          ["Wednesday 23 September", [["12:51", ["$NEAR just keeps going up 65% from the call.", "NEAR intents essentially allows you to swap different crypto assets seamlessly and privately."], "Six days later", "Up 65%, with a plain explanation of what NEAR does, so you know what’s behind the move."]]],
        ],
      },
      {
        name: "Bitcoin",
        days: [
          ["Friday 13 November", [["21:01", ["Thoughts on BTC are if we don’t hold the 200w (67k) then we will revisit the lows of the summer around 58k.", "My base case right now is a new macro low which would be below 60k"], "The view", "The 200w is Bitcoin’s average price over 200 weeks, a line many investors watch. We said what we thought would happen if it broke."]]],
          ["Sunday 22 November", [["23:53", ["BTC created a new macro low of $55k on Friday.", "I’m letting the accumulation part of the process play out."], "It happens", "Just over a week later, Bitcoin was at $55,000. We waited instead of rushing in."]]],
          ["Thursday 3 December", [["11:21", ["So in my opinion BTC will price around 40k"], "The price we wanted", "Bitcoin was still above $50,000 when we wrote this. News about quantum computers had shaken crypto, and we named the level where it would look good value."]]],
          [
            "Friday 4 December",
            [
              ["23:38", ["Have started my bids on BTC here @ 42300", "Will bid all the way down to 38k if we get it."], "Buying when others are selling", "The next day it was there. A bid is an order to buy, and we planned to keep buying if it went lower."],
              ["23:38", ["<b>What is an asymmetric bet?</b>", "An asymmetric bet is one where the possible upside is much bigger than the possible downside."], "A term, explained", "We used the phrase, so we explained it. That’s how you pick up the language as you go."],
            ],
          ],
          ["Sunday 6 December", [["13:58", ["Idea behind BTC is quite simple", "Look for 50k+"], "The target", "One line, so everyone knows what we’re aiming for."]]],
          ["Wednesday 9 December", [["14:48", ["@50600", "Shaving some @ 15% up"], "Five days after buying", "Bitcoin passed the $50,000 target. Shaving means selling a small part to bank some profit."]]],
        ],
      },
    ],
  },
];

const text = (html: string) => html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const attr = (s: string) => s.replace(/"/g, "&quot;");

function panel(chat: Chat, open: boolean): string {
  let first: Msg | undefined;
  const items = chat.stories
    .map((story, s) => {
      const timed = chat.id === "news" || story.days.length === 1;
      const head = `<div class="cd-sep" data-story="${s}"><span>${story.name}</span></div>`;
      return (
        head +
        story.days
          .map(
            ([, messages]) =>
              messages
                .map((m) => {
                  const on = !first;
                  first = first || m;
                  const [time, lines, title, means] = m;
                  return `<button type="button" class="cd-msg" aria-pressed="${on}" tabindex="${on ? 0 : -1}" data-story="${s}" data-title="${attr(title)}" data-means="${attr(means)}" aria-label="${attr(text(lines.join(" ")))}. ${timed ? `${time}. ` : ""}Show what this means">${lines.map((l) => `<span>${l}</span>`).join("")}${timed ? `<time>${time}</time>` : ""}</button>`;
                })
                .join("\n")
          )
          .join("\n")
      );
    })
    .join("\n");
  return `<div class="cd-panel" role="tabpanel" id="cd-${chat.id}" aria-labelledby="cd-tab-${chat.id}"${open ? "" : " hidden"}>
<div class="cd-jump" role="group" aria-label="Jump to a ${chat.id === "news" ? "topic" : "trade"} in this chat">${chat.stories.map((s, i) => `<button type="button" data-jump="${i}" aria-pressed="${i === 0}">${s.name}</button>`).join("")}</div>
<div class="cd-phone"><div class="cd-head"><span class="cd-av"><img src="/images/v2/logo-mark.png" alt="" width="26" height="21"></span><div><b>Winsights ${chat.name}</b><span>${chat.sub}</span></div></div>
<div class="cd-msgs" role="group" aria-label="Messages in Winsights ${chat.name}. Choose one to see what it means">
${items}
</div></div>
<div class="cd-side"><div class="cd-why"><span class="cd-k">What it means</span><strong class="cd-t">${first![2]}</strong><p class="cd-p">${first![3]}</p></div></div>
<div class="cd-foot"><button type="button" class="cd-play" data-play hidden>Pause</button><a href="${chat.link[0]}">${chat.link[1]}</a></div>
<svg class="cd-arrow" aria-hidden="true"><path class="cd-line"/><path class="cd-tip"/></svg>
</div>`;
}

export function chatDemo(): string {
  return `<div class="cd" id="chat-demo">
<div class="cd-menu" role="tablist" aria-label="Winsights chats" aria-orientation="vertical">
${CHATS.map((c, i) => `<button type="button" role="tab" id="cd-tab-${c.id}" aria-controls="cd-${c.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ""}><strong>${c.name}</strong><span>${c.about}</span></button>`).join("\n")}
<p class="cd-more">There’s also Chat, where you can ask anything, however basic. Members and the team reply.</p>
</div>
<div class="cd-stage">
${CHATS.map((c, i) => panel(c, i === 0)).join("\n")}
</div>
</div>`;
}
