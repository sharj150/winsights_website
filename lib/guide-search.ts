// How each guide appears in search, and the common questions at the end of it.
// title: up to 48 characters (" | Winsights" is added). desc: 110 to 160 characters.
// Checked 30 December 2026: UK tax figures for 2026/27, UK leverage limits and the next Bitcoin halving. Update UPDATED when a guide changes.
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
};
