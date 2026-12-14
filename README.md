# Free Bet to Cash

A small web page that shows how much of a free bet you can turn into real cash, by hedging the other outcomes with real money.

🔗 **Live:** https://gojiradarpan.github.io/free-bet-to-cash/

## What it does

- Enter the odds for every outcome and it shows the **cash conversion**: the percentage of the free bet you keep, whatever the result is.
- Works for 2, 3 or 4 outcomes.
- Choose where the free bet goes: on the **highest odds** (the default) or on any outcome you pick.
- Tells you when a free bet on that outcome would lose money.

**Baseline:** 63% is a good conversion. For example, a free bet at 5.00 hedged at 1.187 converts at about 63%.

Odds are in decimal format (e.g. 2.50).

## The formula

```
conversion = (free bet odds - 1) × (1 - 1/hedge odds 1 - 1/hedge odds 2 - ...)
hedge stake = free bet × (free bet odds - 1) / hedge odds
```

## Built with

Plain HTML, CSS and JavaScript (index.html, style.css and script.js), no frameworks. Hosted with GitHub Pages.

## Run it locally

```
git clone https://github.com/gojiradarpan/free-bet-to-cash.git
cd free-bet-to-cash
open index.html # macOS
```

On Windows or Linux, just double-click index.html.

## Part of my portfolio

This is one of my personal projects: https://gojiradarpan.github.io/my-website/

© Darpan Bhandari
