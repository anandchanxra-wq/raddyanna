# Raddy Anna — Play Lounge

A responsive, independent free-play arcade prototype.

## Included experiences

- **Golden Reels** — visual-only reel animation. It has no stake, balance, payout or prize mechanic.
- **Dragon & Tiger** — themed memory-matching puzzle.
- **Aviator Sky Dash** — one-tap timing/reflex challenge. No multiplier or cash-out mechanic.
- **Ali Baba Treasure Vault** — clue-based logic puzzle.

## Run locally

Open `index.html` in a browser, or run:

```bash
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Deploy on Vercel

Import this repository into Vercel. It is a static site with no build command and no required environment variables. Use the repository root as the output directory.

## Important prototype boundaries

- Free-play entertainment only.
- No real-money betting or wagering.
- No deposits, payment gateway, withdrawals, cash prizes or cash-out.
- No purchaseable, transferable or redeemable points/coins.
- No game-provider API or third-party casino game integration.
- No user authentication or production admin panel is included.
- Game activity and progress are held in the current browser session only; refreshing clears them.
- The games are original themed experiences and do not reproduce third-party provider assets or proprietary game code.

## Technical notes

- Vanilla HTML, CSS and JavaScript.
- No build step or npm dependencies.
- Responsive mobile-first layout.
- The games are client-side demonstrations, not real-money gaming products.
