// How each guide appears in search, and the common questions at the end of it.
// title: up to 48 characters (" | Winsights" is added). desc: 110 to 160 characters.
// Checked 30 December 2026: UK tax figures for 2026/27, UK leverage limits, ISA rules after the October 2026 Budget, 2027 market holidays and the next Bitcoin halving. Update UPDATED when a guide changes.
export const UPDATED = "2026-12-30";

type Search = { title: string; desc: string; asks: [question: string, answer: string][] };
const guide = (slug: string, text: string) => `<a href="/learn/${slug}">${text}</a>`;

export const SEARCH: Record<string, Search> = {
  "what-is-a-share": {
    title: "What is a share? How shares work, explained",
    desc: "A share is a small slice of a company. See how shares make money, what moves the price and how it works with ten shares at £20. Free UK guide.",
    asks: [
      ["Is a share the same as a stock?", "In everyday use, yes. People in the UK usually say “shares” and people in the US say “stocks”. Both mean part-ownership of a company."],
      ["How many shares do I need to buy?", "One is enough, and many apps let you buy a fraction of one. What matters is how much money you put in, not how many shares it buys."],
      ["Do I pay tax on shares in the UK?", `You usually pay 0.5% when you buy UK shares. Outside an ISA, you may also owe Capital Gains Tax on yearly profits above £3,000 (2026/27). ${guide("stocks-and-shares-isa", "How an ISA changes that")}.`],
    ],
  },
  "what-is-a-stock-market-index": {
    title: "What is a stock market index? A UK guide",
    desc: "What the FTSE 100, S&P 500 and Nasdaq-100 measure, how they’re worked out, and why a few big companies can move a whole index. With an example.",
    asks: [
      ["What’s the difference between the FTSE 100 and the FTSE 250?", "The FTSE 100 holds the largest companies listed in London, and many of them earn most of their money abroad. The FTSE 250 holds the next 250, which tend to depend more on the UK economy."],
      ["What does “the FTSE is up 50 points” mean?", "A point is one unit of the index. If the FTSE 100 is at 10,000 and rises 50 points, that’s 0.5%. The percentage tells you more than the points."],
      ["How do I invest in an index?", `Through a fund or ETF that follows it. ${guide("etfs-and-index-funds", "ETFs and index funds, compared")}.`],
    ],
  },
  "etfs-and-index-funds": {
    title: "ETFs vs index funds: the difference explained",
    desc: "ETFs and index funds both buy a whole basket of investments in one go. Compare how they trade, what they cost and what accumulating means.",
    asks: [
      ["Can I hold ETFs in an ISA?", `Yes. Most ETFs and index funds sold in the UK can go in a ${guide("stocks-and-shares-isa", "stocks and shares ISA")}, where gains and dividends are free of UK tax.`],
      ["What does UCITS mean?", "It’s a set of rules for funds sold to the public in the UK and Europe. Most ETFs on UK platforms have it in their name. Many US ETFs don’t, which is why you often can’t buy them here."],
      ["Is an ETF safer than a single share?", "It spreads your money across many companies, so one bad result matters less. Its price still falls when the whole market falls."],
    ],
  },
  "stocks-and-shares-isa": {
    title: "What is a stocks and shares ISA? 2026/27 guide",
    desc: "How a stocks and shares ISA works, the £20,000 allowance for 2026/27, and what you’d pay in tax without one. Plain English, with a worked example.",
    asks: [
      ["What tax would I pay without an ISA?", "In 2026/27 you can make £3,000 of gains and earn £500 of dividends before tax. Above that, gains on shares are taxed at 18% or 24%, and dividends at 10.75%, 35.75% or 39.35%, depending on your income."],
      ["Can I have more than one stocks and shares ISA?", "Yes. You can pay into more than one in the same tax year, as long as the total across all your ISAs stays within £20,000."],
      ["Can I move a cash ISA into a stocks and shares ISA?", "Yes. Ask the new provider to transfer it for you. If you take the cash out yourself, paying it back in can use up your allowance."],
    ],
  },
  "pound-cost-averaging": {
    title: "What is pound-cost averaging? With an example",
    desc: "Pound-cost averaging means investing the same amount at regular intervals. See how £100 a month works out, and how it compares with a lump sum.",
    asks: [
      ["Is pound-cost averaging the same as DCA?", "Yes. DCA stands for dollar-cost averaging, the American name. In crypto chats you’ll often see “DCAing”, which means buying a bit at a time."],
      ["Is it better than investing a lump sum?", "It depends on what the price does next. A lump sum does better if the market rises from the start. Averaging does better if it dips along the way."],
      ["How often should you invest?", "Monthly is the most common choice, because it lines up with payday. Check the dealing fee first: on small amounts, a fixed fee takes a bigger share."],
    ],
  },
  "compounding-explained": {
    title: "Compounding explained: how money grows",
    desc: "How returns on your returns add up, why time matters most, and the rule of 72 for working out how long money takes to double. With an example.",
    asks: [
      ["What’s the difference between simple and compound interest?", "Simple interest is paid only on what you put in. Compound interest is paid on that plus the interest you’ve already earned. £1,000 at 5% for ten years earns £500 with simple interest and about £629 with compound."],
      ["Does compounding work with shares?", `It can, if you leave your gains in and reinvest your ${guide("dividends-explained", "dividends")}. Share prices don’t grow at a steady rate, so the path is bumpier than the example.`],
      ["How long does it take to double your money?", "Divide 72 by the yearly return. At 4% it’s about 18 years, and at 8% it’s about 9."],
    ],
  },
  "bull-and-bear-markets": {
    title: "Bull vs bear market: the difference explained",
    desc: "A bull market is a long rise and a bear market is a long fall. Learn the 20% rule, what a correction is, and what bullish and bearish mean.",
    asks: [
      ["Why are they called bulls and bears?", "The usual explanation is how each animal attacks. A bull thrusts its horns up, and a bear swipes its paws down. Nobody knows for certain where the words began."],
      ["How long does a bear market last?", "It varies a lot. The S&P 500’s fall in 2020 took about a month. The one that began in 2007 took about 17 months."],
      ["What is a dead cat bounce?", "A short rise in the middle of a longer fall. It can look like a recovery until the price drops below its old low."],
    ],
  },
  "what-is-market-cap": {
    title: "What is market cap? Meaning and formula",
    desc: "Market cap is the share price times the number of shares. See why a £10 share can belong to a bigger company than a £100 one, with an example.",
    asks: [
      ["How do you calculate market cap?", "Multiply the share price by the number of shares. A company with 500 million shares at £4 each has a market cap of £2 billion."],
      ["What counts as a large cap?", "There’s no official line. In the US it usually means above $10 billion. In the UK, people often use the FTSE 100 as a rough guide."],
      ["What does market cap mean in crypto?", "The same idea: the price of one coin times the number of coins in circulation. “Fully diluted” value counts every coin that will ever exist, including ones not released yet."],
    ],
  },
  "pe-ratio-explained": {
    title: "What is a P/E ratio? Explained with an example",
    desc: "The P/E ratio shows how much you pay for each £1 of a company’s yearly profit. See how it’s worked out and what a high or low number can mean.",
    asks: [
      ["What is a good P/E ratio?", "There isn’t one number. It depends on the industry, how fast the company is growing, and interest rates. Compare it with similar companies and with its own history."],
      ["Why do some companies have no P/E?", "Because they’re making a loss. With no profit to divide by, the ratio doesn’t work, so investors look at measures such as price to sales."],
      ["What is the PEG ratio?", "It’s the P/E divided by the expected yearly growth in profit. A P/E of 30 with 30% growth gives a PEG of 1. It helps you compare fast growers with slow ones."],
    ],
  },
  "earnings-season-explained": {
    title: "Earnings season explained: what to watch",
    desc: "When earnings season happens, what revenue, EPS and guidance mean, and why a share can fall on good results. Plain English, with an example.",
    asks: [
      ["When is earnings season?", "It starts about two weeks after each quarter ends: mid-January, mid-April, mid-July and mid-October. The big US banks usually go first."],
      ["What does EPS mean?", "Earnings per share: the company’s profit divided by its number of shares. A company that makes £10m and has 5m shares has an EPS of £2."],
      ["What time do companies report?", "Most US companies report before their market opens, around midday in the UK, or after it closes at 9pm. UK companies usually report at 7am."],
    ],
  },
  "dividends-explained": {
    title: "Dividends explained: yield, dates and UK tax",
    desc: "What a dividend is, how dividend yield works, the ex-dividend date, and how dividends are taxed in the UK in 2026/27. With a worked example.",
    asks: [
      ["How are dividends taxed in the UK?", `The first £500 is tax-free in 2026/27. Above that you pay 10.75%, 35.75% or 39.35%, depending on your income tax band. Dividends inside an ${guide("stocks-and-shares-isa", "ISA")} are free of UK tax.`],
      ["How often are dividends paid?", "Many UK companies pay twice a year, and many US companies pay every three months. Some funds pay monthly."],
      ["Is a very high dividend yield a good sign?", "Not always. The yield also rises when the share price falls, so a very high one can mean investors expect the payment to be cut."],
    ],
  },
  "what-is-an-ipo": {
    title: "What is an IPO? How company listings work",
    desc: "An IPO is when a company first sells its shares to the public. Learn about offer price, opening price and lock-ups, using Anthropic’s 2026 listing.",
    asks: [
      ["Can you buy IPO shares in the UK?", "Sometimes. Some UK platforms let you apply before a listing, if the company includes everyday investors. Otherwise you can buy once trading starts, at the market price."],
      ["Why do some shares fall after an IPO?", "Early demand can push the price above what investors will pay once the excitement settles. Anthropic opened at $111.50 in November 2026 and traded below its $83 offer price within days."],
      ["What is a direct listing?", "The company joins the stock exchange without selling new shares. Existing owners sell theirs, and there’s no offer price."],
    ],
  },
  "inflation-and-cpi": {
    title: "Inflation and CPI explained: a UK guide",
    desc: "What CPI measures, when UK and US inflation figures come out, what core inflation means and why the number moves markets. With an example.",
    asks: [
      ["What time is UK inflation data released?", "At 7am, once a month, from the Office for National Statistics. It’s usually a Wednesday, and it covers the month before."],
      ["What’s the difference between CPI and RPI?", "RPI is an older measure that includes mortgage interest, and it’s usually higher. It’s no longer an official national statistic, but it’s still used for some things, such as student loan interest."],
      ["Does lower inflation mean prices are falling?", "No. It means they’re rising more slowly. Prices only fall when inflation is below zero, which is called deflation."],
    ],
  },
  "interest-rates-and-bank-rate": {
    title: "Bank Rate explained: how UK interest rates work",
    desc: "Who sets Bank Rate, how often it can change, and what it does to mortgages, savings and markets. Plain English, with a £200,000 mortgage example.",
    asks: [
      ["When does the Bank of England announce interest rates?", "Eight times a year, usually at noon on a Thursday. It can also leave rates where they are, which is called a hold."],
      ["What is a basis point?", "One hundredth of a percent. A rise of 25 basis points is 0.25%, so a rate of 4% becomes 4.25%. You’ll see it written as bps."],
      ["How does Bank Rate affect my mortgage?", "A tracker mortgage moves with it. A fixed rate stays the same until the deal ends, and new fixed deals follow what markets expect rates to do next."],
    ],
  },
  "bonds-gilts-and-yields": {
    title: "What is a gilt? Bonds and yields explained",
    desc: "A gilt is a loan to the UK government. See how bonds pay you, why prices fall when yields rise, and why everyone watches the 10-year yield.",
    asks: [
      ["Are gilts taxed in the UK?", "You pay Income Tax on the interest, but there’s no Capital Gains Tax on gilts you hold directly. Inside an ISA, both are tax-free."],
      ["Are bonds safer than shares?", "They’re usually steadier, because the payments are set in advance. Their prices still move, and a borrower can fail to pay. UK government bonds are seen as among the safest."],
      ["What is an index-linked gilt?", "One that keeps up with inflation. Its interest and its final repayment both rise with the RPI measure of prices."],
    ],
  },
  "hawkish-and-dovish": {
    title: "Hawkish vs dovish: what do they mean?",
    desc: "Hawkish means leaning towards higher interest rates, and dovish towards lower ones. See how to spot the tone and why it moves currencies and gold.",
    asks: [
      ["Is hawkish good or bad for the pound?", "A hawkish Bank of England usually lifts the pound, because higher rates make it more attractive to hold. If everyone expected it already, the pound may not move."],
      ["Is hawkish good or bad for gold?", "Usually bad in the short term. Gold pays no interest, so it looks less attractive when rates are expected to rise."],
      ["What is the dot plot?", "A chart the US Federal Reserve publishes four times a year. Each dot shows where one official thinks interest rates will be, so traders use it to judge the tone."],
    ],
  },
  "non-farm-payrolls-explained": {
    title: "Non-farm payrolls (NFP) explained for UK traders",
    desc: "What NFP measures, what time it comes out in the UK, and how the dollar, gold and shares tend to react to a strong or weak US jobs report.",
    asks: [
      ["What time is NFP in the UK?", "1:30pm for most of the year. For a few weeks in March and around the end of October, when the US and UK change their clocks on different dates, it’s 12:30pm."],
      ["Is NFP always on the first Friday?", "Usually. It can move around public holidays, or if the US government shuts down, so check the calendar each month."],
      ["How does NFP affect gold?", "A weak number often lifts gold, because it makes lower interest rates more likely. On 2 October 2026 the US reported 29,000 new jobs against a forecast of 90,000, and gold jumped within minutes."],
    ],
  },
  "risk-on-and-risk-off": {
    title: "Risk-on vs risk-off: what do they mean?",
    desc: "Risk-on means investors are buying riskier assets. Risk-off means they’re moving to safer ones. See what tends to rise and fall in each.",
    asks: [
      ["What are safe havens?", "Assets people move to when they’re worried: government bonds, the US dollar, the Japanese yen, the Swiss franc and gold."],
      ["Is Bitcoin risk-on or risk-off?", "So far it has mostly traded like a risk-on asset, rising and falling with technology shares. Some people call it digital gold, but it has often dropped on risk-off days."],
      ["What is the VIX?", "An index that shows how much movement traders expect in the S&P 500 over the next month. It’s often called the fear index, and it tends to jump on risk-off days."],
    ],
  },
  "long-and-short": {
    title: "Long vs short in trading: what they mean",
    desc: "Going long means you gain if a price rises. Going short means you gain if it falls. See how shorting works, step by step, with a £50 share.",
    asks: [
      ["Can you short shares in the UK?", `Yes. Most people do it with a CFD or a spread bet instead of borrowing the shares themselves. Both use ${guide("leverage-and-margin", "margin")}.`],
      ["What is a short squeeze?", "When a price that many people have shorted rises, they have to buy back to get out. That buying pushes the price up even further."],
      ["How do I read a short trade idea?", "The idea is to sell first and buy back lower, so the target is below the entry price and the stop loss is above it."],
    ],
  },
  "leverage-and-margin": {
    title: "Leverage and margin explained: UK limits",
    desc: "How leverage lets a small deposit control a big position, what a margin call is, and the UK limits for each market. With a £1,000 example.",
    asks: [
      ["What are the UK leverage limits?", "For everyday traders using CFDs or spread bets: up to 30:1 on major currency pairs, 20:1 on gold and major indices, 10:1 on other commodities and 5:1 on shares."],
      ["Can you lose more than your deposit?", "UK rules protect everyday traders here. With a CFD or spread bet, you can’t lose more than the money in that trading account. It’s called negative balance protection."],
      ["What is free margin?", "The money in your account that isn’t tied up in open trades. It’s what you can use to open new ones, or to cover a move against you."],
    ],
  },
  "stop-loss-and-take-profit": {
    title: "What is a stop loss? And take profit, explained",
    desc: "A stop loss gets you out if a trade goes wrong, and a take profit banks it when it goes right. See where to put them, using one of our gold trades.",
    asks: [
      ["What is a trailing stop loss?", "A stop that follows the price as it moves your way, and stays put when it moves against you. It locks in more as the trade goes on."],
      ["What is a guaranteed stop?", "One that always fills at the exact price you set, even if the market jumps past it. Brokers usually charge a small fee for it."],
      ["Do long-term investors use stop losses?", `Many don’t. If you plan to hold for years, a stop can sell you out on a normal dip. Long-term investors often manage risk through ${guide("risk-reward-and-position-sizing", "how much they buy")}.`],
    ],
  },
  "risk-reward-and-position-sizing": {
    title: "Risk/reward ratio and position sizing explained",
    desc: "How to compare what you could lose with what you’re aiming for, and how to work out your position size. With the sums on a £5,000 account.",
    asks: [
      ["What is a good risk/reward ratio?", "Many traders look for at least 1:2, so one winner covers two losers. A lower ratio can still work if you’re right more often."],
      ["How do you calculate position size?", "Divide the amount you’re prepared to lose by the distance to your stop. If you’ll risk £50 and your stop is 50p away, you buy 100 shares."],
      ["What is the 1% rule?", "Risk no more than 1% of your account on one trade. On £5,000 that’s £50. It keeps a run of losses small enough to recover from."],
    ],
  },
  "pips-lots-and-spreads": {
    title: "What is a pip? Pips, lots and spreads explained",
    desc: "What a pip, a lot and a spread mean in forex and gold, how much each pip is worth and what a trade costs. With a GBP/USD example.",
    asks: [
      ["How much is a pip worth?", "On a standard lot of a pair such as GBP/USD, one pip is worth $10. On a mini lot it’s $1, and on a micro lot it’s 10 cents."],
      ["How many pips is a $1 move in gold?", "Ten, if you count 10 cents as a pip, which is how most traders do it and how we do it at Winsights. Some brokers count 1 cent, so check before you compare."],
      ["What’s the difference between a pip and a point?", "It depends on the market. On an index such as the FTSE 100, a point is one whole number. In currencies, a point is usually a tenth of a pip."],
    ],
  },
  "support-and-resistance": {
    title: "Support and resistance explained for beginners",
    desc: "Support is where falls tend to stop, and resistance is where rises tend to stop. Learn how to find the levels and what happens when one breaks.",
    asks: [
      ["What is a breakout?", "When the price pushes through a level it has struggled to pass. Traders watch whether it stays there, because some breakouts fail and fall back."],
      ["Which chart is best for finding levels?", "Levels on daily and weekly charts tend to matter most, because more people can see them. Shorter charts help with the exact entry."],
      ["Why do round numbers matter?", "People like to place orders at them. Levels such as $4,000 on gold or 1.30 on GBP/USD collect more buyers and sellers than the prices around them."],
    ],
  },
  "ai-stock-trading": {
    title: "AI stock trading explained: how it works",
    desc: "What AI stock trading means, how AI research tools and trading bots work, what they do well, and how to check a website before you use it. UK guide.",
    asks: [
      ["Can AI predict the stock market?", "It can spot patterns and weigh up the odds, but prices also move on news nobody has seen yet. Use it to do the reading faster, then make the call yourself."],
      ["Is AI stock trading legal in the UK?", "Yes, you can use AI tools and trading bots. A firm that advises you, manages your money or arranges trades for you in the UK usually has to be authorised by the Financial Conduct Authority (FCA)."],
      ["How do I check an AI trading website?", 'Search its name on the <a href="https://www.fca.org.uk/consumers/fca-firm-checker" target="_blank" rel="noopener">FCA’s Firm Checker</a>. It shows whether the firm is authorised and what it’s allowed to do. The FCA also publishes warnings about named websites, and many of them have “AI” in the name.'],
    ],
  },
  "how-to-start-investing-uk": {
    title: "How to start investing in the UK: 4 steps",
    desc: "How to start investing in the UK, in four steps: set a goal, choose an account such as an ISA, pick an investment and make it a habit. With a worked example.",
    asks: [
      ["How much money do I need to start investing?", "Many UK platforms let you start with £25 a month or less, and some let you buy a fraction of a share for £1. <a href=\"/learn/pound-cost-averaging\">How investing a set amount works</a>."],
      ["What is the best way for a beginner to invest?", "There’s no single answer, as it depends on your goal and your time. Many people begin with a low-cost index fund inside an ISA, then add single shares as they learn. <a href=\"/learn/etfs-and-index-funds\">ETFs and index funds compared</a>."],
      ["Do I need to pay tax on my investments?", "Inside an ISA, no. Outside one, you may owe tax on gains above £3,000 and dividends above £500 in 2026/27. <a href=\"/learn/capital-gains-tax-on-shares\">How Capital Gains Tax works on shares</a>."],
    ],
  },
  "how-to-start-trading": {
    title: "How to start trading: a UK beginner’s guide",
    desc: "How to start trading in the UK, step by step: choose one market, practise on a demo, plan your entry, stop and target, and size it. With a worked example.",
    asks: [
      ["How much money do I need to start trading?", "Some brokers accept £50 to £100, but the amount matters less than the share you risk each time. Many traders risk 1% to 2% of the account on a trade. <a href=\"/learn/risk-reward-and-position-sizing\">How to work out your size</a>."],
      ["Can I teach myself to trade?", "Yes, and many people do. Expect it to take months, not days. Learn the basics, practise on a demo account, and review your trades with people who’ll tell you what you missed."],
      ["What’s the difference between trading and investing?", "Mostly time. Traders hold for minutes to weeks, investors for years. <a href=\"/learn/investing-vs-trading\">The two compared</a>."],
    ],
  },
  "investing-vs-trading": {
    title: "Investing vs trading: the difference explained",
    desc: "Investing vs trading explained: how long you hold, what you look at, how risk is managed and why some people do both. Plain-English guide for UK beginners.",
    asks: [
      ["Is trading or investing better for beginners?", "Investing asks for less time and fewer decisions, so many people begin there. Trading needs regular attention and a plan for every position. Your time and temperament matter as much as the money."],
      ["Is trading taxed differently in the UK?", "It depends on the product. Gains on shares and CFDs can be liable to Capital Gains Tax, and spread betting profits usually aren’t. <a href=\"/learn/spread-betting-vs-cfds\">Spread betting and CFDs compared</a>."],
      ["Can I trade inside an ISA?", "You can buy and sell shares, funds and ETFs as often as you like in a stocks and shares ISA. Leveraged products such as CFDs and spread bets can’t go in one."],
    ],
  },
  "sp-500-from-the-uk": {
    title: "How to invest in the S&P 500 from the UK",
    desc: "How UK investors buy the S&P 500: funds and ETFs, holding one in an ISA, what the charges mean and how the pound changes your return. With an example.",
    asks: [
      ["Can I buy the S&P 500 in an ISA?", "Yes. UK-listed ETFs and many index funds that follow it can go in a stocks and shares ISA. <a href=\"/learn/stocks-and-shares-isa\">How the ISA works</a>."],
      ["What’s the difference between an accumulating and a distributing fund?", "Accumulating funds reinvest the dividends for you, so the price grows faster. Distributing funds pay them out as cash. The underlying companies are the same."],
      ["Is the S&P 500 the same as the Nasdaq?", "No. The S&P 500 covers all kinds of large US companies. The Nasdaq-100 holds 100 large companies listed on the Nasdaq exchange and leans more towards technology. <a href=\"/learn/what-is-a-stock-market-index\">How an index works</a>."],
    ],
  },
  "cash-isa-vs-stocks-and-shares-isa": {
    title: "Cash ISA vs stocks and shares ISA: compared",
    desc: "Cash ISA or stocks and shares ISA? Compare returns, ups and downs, the shared £20,000 allowance and how time affects the choice. Clear UK guide for 2026/27.",
    asks: [
      ["Is the cash ISA limit being cut to £12,000?", "No. A £12,000 limit for under-65s was planned for April 2027, and the Budget on 28 October 2026 dropped it. You can still put up to £20,000 a year into a cash ISA."],
      ["Can I have both types of ISA?", "Yes. You can pay into both in the same tax year, as long as the total stays within your £20,000 allowance for 2026/27."],
      ["Can I move money from a cash ISA to a stocks and shares ISA?", "Yes. Ask the new provider to do an ISA transfer. If you withdraw the cash yourself and pay it back in, it can count towards this year’s allowance."],
      ["Is my money protected?", "Savings are covered by the Financial Services Compensation Scheme up to £120,000 for each bank. Investments are covered up to £85,000 if an authorised firm fails. It doesn’t cover a fall in the market."],
    ],
  },
  "isa-vs-sipp": {
    title: "ISA vs SIPP: the key differences explained",
    desc: "ISA vs SIPP compared: tax relief, when you can take the money out, how much you can pay in for 2026/27, and a £100 worked example. Plain-English UK guide.",
    asks: [
      ["Can I have an ISA and a SIPP?", "Yes. They have separate allowances, so you can pay into both in the same tax year."],
      ["What does SIPP stand for?", "Self-invested personal pension. It’s a pension where you choose the investments, such as shares, funds and ETFs."],
      ["Should I use my workplace pension first?", "Many people look there first, because employers usually add money when you do. Compare what your employer pays in before you decide where the next pound goes."],
    ],
  },
  "capital-gains-tax-on-shares": {
    title: "Capital Gains Tax on shares: 2026/27 UK guide",
    desc: "How Capital Gains Tax works on shares in 2026/27: the £3,000 tax-free amount, the 18% and 24% rates, how losses help and a worked £8,000 example. UK guide.",
    asks: [
      ["When do I pay Capital Gains Tax on shares?", "Usually by 31 January after the tax year ends, through Self Assessment. For gains in 2026/27, that’s 31 January 2028."],
      ["Can I sell shares and buy them straight back?", "You can, but if you buy the same shares within 30 days, HMRC matches the sale to the new purchase, so it may not lock in the gain you planned."],
      ["Where can I check the latest rates?", "On <a href=\"https://www.gov.uk/capital-gains-tax\" target=\"_blank\" rel=\"noopener\">GOV.UK’s Capital Gains Tax pages</a>. Rates and allowances can change at each Budget."],
    ],
  },
  "how-to-research-a-stock": {
    title: "How to research a stock before you buy it",
    desc: "How to research a stock in four steps: the business, the numbers, the price, and the reason and risk. Includes a one-page research note you can copy.",
    asks: [
      ["Where do I find a company’s annual report?", "On its own website, usually under “Investors”. UK companies also file accounts at Companies House, and US companies file theirs with the SEC."],
      ["What should a beginner look at first?", "Sales, profit and debt, over at least five years. They tell you whether the business is growing, whether it makes money and whether it owes too much."],
      ["How long does it take to research a share?", "A first look can take an hour. A view you’d back with real money usually takes several, and it’s worth updating after each set of results."],
    ],
  },
  "fundamental-vs-technical-analysis": {
    title: "Fundamental vs technical analysis explained",
    desc: "Fundamental vs technical analysis: what each one looks at, when to use it, and how traders combine the two. With a gold example, in plain English.",
    asks: [
      ["Which is better for beginners?", "Start with what moves your market, because it explains the big swings. Then learn support, resistance and trends, so you know where to act."],
      ["Do professional traders use technical analysis?", "Many do, often for timing and for setting stops. Research desks usually begin with the fundamentals and use the chart to plan the trade."],
      ["What are examples of fundamental data?", "Company results, inflation, interest rates and jobs reports. <a href=\"/learn/inflation-and-cpi\">What CPI tells you</a>."],
    ],
  },
  "how-to-read-candlestick-charts": {
    title: "How to read candlestick charts for beginners",
    desc: "How to read a candlestick chart: what the body, wicks and colours mean, which time frame to use and a worked example of one daily candle. For beginners.",
    asks: [
      ["What do red and green candles mean?", "Green usually means the price closed above its open, and red means it closed below. Some charts use white and black, or let you choose."],
      ["What is a doji?", "A candle that opens and closes at almost the same price, so it has hardly any body. It shows buyers and sellers were evenly matched."],
      ["Which time frame is best for beginners?", "The daily chart is a calm place to start. It has less noise, and you only need to check it once a day."],
    ],
  },
  "stock-market-opening-times-uk": {
    title: "Stock market opening times in UK time (2027)",
    desc: "UK stock market opening times: London 8am to 4.30pm, New York 2.30pm to 9pm UK time. Plus forex and gold hours, clock changes and 2027 bank holidays.",
    asks: [
      ["What time does the US stock market open in the UK?", "2.30pm UK time for most of the year, and 1.30pm in the short periods when only one country has changed its clocks."],
      ["Is the stock market open on bank holidays?", "London closes on the bank holidays of England and Wales. New York usually stays open on UK bank holidays, unless it’s a US holiday too."],
      ["What time does the forex market open on Sunday?", "About 10pm UK time on Sunday, when trading begins in Asia and the Pacific. It runs until about 10pm on Friday."],
    ],
  },
  "how-forex-trading-works": {
    title: "How forex trading works: a beginner’s guide",
    desc: "How forex trading works: reading a currency pair, what moves the pound and dollar, what pips are and a worked GBP/USD trade. Plain-English UK guide.",
    asks: [
      ["Which currency pairs are best for beginners?", "The majors, such as EUR/USD and GBP/USD. They’re the most traded, so costs are usually lower and there’s plenty of news to learn from."],
      ["What time is best to trade forex in the UK?", "The busiest hours are 1pm to 4.30pm, when London and New York are both open. <a href=\"/learn/stock-market-opening-times-uk\">Market hours in UK time</a>."],
      ["Is forex trading taxed in the UK?", "It depends how you trade it. Spread betting profits usually aren’t taxed, and CFD profits can be. <a href=\"/learn/spread-betting-vs-cfds\">The two compared</a>."],
    ],
  },
  "how-to-trade-gold": {
    title: "How to trade gold (XAU/USD): a UK guide",
    desc: "How to trade gold in the UK: what moves XAU/USD, the ways to buy or trade it, the best times to watch and a worked trade with a stop loss and target.",
    asks: [
      ["What does XAU/USD mean?", "XAU is the market code for one troy ounce of gold, and USD is the US dollar. XAU/USD at 3,500 means an ounce costs $3,500."],
      ["What time does gold trade in the UK?", "Almost round the clock, from late Sunday to late Friday with a one-hour break each night. It’s busiest from 1pm to 4.30pm. <a href=\"/learn/stock-market-opening-times-uk\">Market hours in UK time</a>."],
      ["Do you pay tax on gold in the UK?", "UK legal tender coins such as Britannias and Sovereigns are free of Capital Gains Tax. Bars, funds and CFDs can be taxed on gains above your £3,000 allowance for 2026/27."],
    ],
  },
  "spread-betting-vs-cfds": {
    title: "Spread betting vs CFDs: UK differences",
    desc: "Spread betting vs CFDs in the UK: how each one works, how you choose your size, how they’re taxed in 2026/27 and the same trade worked through both ways.",
    asks: [
      ["Is spread betting tax-free in the UK?", "For most people, profits are free of Capital Gains Tax and stamp duty. It depends on your circumstances, and tax rules can change."],
      ["Can I hold a CFD or spread bet for a long time?", "You can, but there’s usually a charge for each night you keep it open, so the cost builds up. They’re mostly used for shorter trades."],
      ["Do I own the shares with a CFD?", "No. You’re trading the change in price. You don’t get voting rights, though your account is usually adjusted when a dividend is paid."],
    ],
  },
  "day-trading-vs-swing-trading": {
    title: "Day trading vs swing trading: which fits you?",
    desc: "Day trading vs swing trading compared: how long you hold, how much time it takes, what it costs and which one fits around a job. Plain-English UK guide.",
    asks: [
      ["Can I swing trade with a full-time job?", "Yes, it’s a common choice. You can plan in the evening, set your entry, stop and target as orders, and check once or twice a day."],
      ["How long do swing traders hold?", "Usually from two days to a few weeks. The trade ends when the price reaches the target or the stop, or when the reason for it has gone."],
      ["Is day trading legal in the UK?", "Yes. The $25,000 minimum you may read about was a US rule for US brokers, and it was replaced in June 2026."],
    ],
  },
  "bitcoin-and-the-halving": {
    title: "Bitcoin halving explained: what it is and when",
    desc: "What Bitcoin is, how the halving works, when the next one is due and why traders watch it. Plain English, with the reward for each block so far.",
    asks: [
      ["When is the next Bitcoin halving?", "Around spring 2028. It happens at block 1,050,000 rather than on a set date, so the estimate moves slightly as blocks are added."],
      ["How many bitcoin are left to mine?", "About 20 million of the 21 million already exist. The rest will come out slowly until around 2140."],
      ["What happens to miners when the reward halves?", "They earn half as many new coins for the same work, plus the fees people pay to send bitcoin. Less efficient miners often switch off."],
    ],
  },
  "stablecoins-explained": {
    title: "What is a stablecoin? USDT and USDC explained",
    desc: "How stablecoins such as USDT and USDC hold their value, what people use them for and what a depeg is. Plain English, with a worked example.",
    asks: [
      ["What’s the difference between USDT and USDC?", "Both aim to be worth one US dollar. Tether runs USDT, the largest. Circle, a company listed in New York, runs USDC. Each publishes its own reports on its reserves."],
      ["Do stablecoins pay interest?", "Holding one doesn’t pay you anything by itself. Some platforms offer a return for lending yours out, which is a separate arrangement with its own terms."],
      ["Are there pound stablecoins?", "Yes, a few, but they’re tiny next to the dollar ones. The UK is bringing in its own rules for stablecoins."],
    ],
  },
};

// Which guide each entry in the glossary (content/glossary.html) links to.
export const GLOSSARY_GUIDES: Record<string, string> = {
  "bull-market-and-bear-market": "bull-and-bear-markets",
  "market-cap": "what-is-market-cap",
  compounding: "compounding-explained",
  "share-stock": "what-is-a-share",
  index: "what-is-a-stock-market-index",
  etf: "etfs-and-index-funds",
  "index-fund-tracker": "etfs-and-index-funds",
  dividend: "dividends-explained",
  "p-e-ratio": "pe-ratio-explained",
  "earnings-season": "earnings-season-explained",
  isa: "stocks-and-shares-isa",
  "pound-cost-averaging-dca": "pound-cost-averaging",
  bond: "bonds-gilts-and-yields",
  gilt: "bonds-gilts-and-yields",
  yield: "bonds-gilts-and-yields",
  "long-and-short": "long-and-short",
  spread: "pips-lots-and-spreads",
  pip: "pips-lots-and-spreads",
  leverage: "leverage-and-margin",
  margin: "leverage-and-margin",
  "stop-loss": "stop-loss-and-take-profit",
  "take-profit": "stop-loss-and-take-profit",
  slippage: "stop-loss-and-take-profit",
  "risk-reward-ratio": "risk-reward-and-position-sizing",
  "position-sizing": "risk-reward-and-position-sizing",
  "support-and-resistance": "support-and-resistance",
  inflation: "inflation-and-cpi",
  cpi: "inflation-and-cpi",
  "bank-rate": "interest-rates-and-bank-rate",
  "central-bank": "interest-rates-and-bank-rate",
  "hawkish-and-dovish": "hawkish-and-dovish",
  "non-farm-payrolls-nfp": "non-farm-payrolls-explained",
  "safe-haven": "risk-on-and-risk-off",
  bitcoin: "bitcoin-and-the-halving",
  halving: "bitcoin-and-the-halving",
  stablecoin: "stablecoins-explained",
  sipp: "isa-vs-sipp",
  cfd: "spread-betting-vs-cfds",
  "spread-betting": "spread-betting-vs-cfds",
  diversification: "etfs-and-index-funds",
};
