# Zombie Farm Landing Page - Plan

## Overview

A dark, atmospheric landing page for **Zombie Farm** - a necromancer farming simulation game where players grow zombies as crops and lead undead armies against human settlements.

**Goals:**
1. Capture the game's unique dark humor and aesthetic
2. Communicate core gameplay loop clearly
3. Generate interest and build a community waitlist
4. Recruit team members (artists, developers, designers)

---

## Page Structure

### 1. Hero Section
**Purpose:** Immediate hook with game identity

- **Headline:** "Grow Your Horde. Conquer the Living."
- **Subheadline:** "A dark farming sim where you cultivate zombies, not crops."
- **Background:** Animated fog drifting over a moonlit graveyard with zombie hands emerging from soil
- **CTA Buttons:**
  - "Join the Waitlist" (primary)
  - "Watch Trailer" (secondary)
- **Visual:** Hero art showing necromancer character overlooking a spooky farm with roaming zombies

---

### 2. Core Gameplay Features
**Purpose:** Explain the unique twist on farming sims

**Layout:** 3-4 feature cards with icons/illustrations

| Feature | Description | Visual |
|---------|-------------|--------|
| **Plant & Grow Zombies** | Tend grave plots, water with blood, harvest your undead army | Zombie seed → growth stages → harvest animation |
| **Build Your Necropolis** | Free-place crypts, labs, and dark structures on your haunted farm | Isometric farm layout with buildings |
| **Command Auto-Battles** | Lead your horde in 2D side-scrolling sieges against human castles | Battle scene with zombies vs knights |
| **Mutate & Evolve** | Create legendary zombies through mutations and fusion | Mutation lab with glowing zombie |

---

### 3. Zombie Showcase
**Purpose:** Show off the variety and personality of zombie types

**Layout:** Horizontal scroll/carousel of zombie cards

**Zombie Types to Feature:**
- **Shambler** - "Your loyal grunt. Slow but dependable."
- **Runner** - "Fast and feral. First to the feast."
- **Brute** - "A walking siege engine."
- **Spitter** - "Ranged acid attacks. Keep your distance."
- **Ghoul** - "Elite predator. Leaps over defenses."
- **Lich** - "Dark magic incarnate."
- **???** - "Discover legendary mutations..."

Each card shows: zombie silhouette/art, name, brief personality line, rarity indicator

---

### 4. Game Loop Visualization
**Purpose:** Show the satisfying gameplay cycle

**Layout:** Animated or static infographic showing:

```
Plant Seeds → Tend & Water → Harvest Zombies → Build Army → Siege Castles → Gain Loot → Expand Farm → (repeat)
```

With dark, stylized icons for each step connected by bone/vine decorations.

---

### 5. Key Features Grid
**Purpose:** Deeper feature list for interested players

**Layout:** 2x3 or 3x2 grid with icons

- **Necromancer RPG:** Level up your dark powers and unlock abilities
- **Free Placement Building:** Design your farm layout however you want
- **Permadeath Stakes:** Every zombie lost in battle is gone forever
- **Day/Night Cycle:** Zombies thrive at night, rest during day
- **Weather Events:** Blood rain, bone storms, and more affect gameplay
- **PvE Campaign:** Conquer villages, towns, fortresses, and castles

---

### 6. Waitlist Signup Section
**Purpose:** Capture early interest

**Layout:** Centered form with graveyard-themed styling

- **Headline:** "Rise from the Grave First"
- **Subtext:** "Join the waitlist for early access and exclusive rewards."
- **Form Fields:**
  - Email (required)
  - "What excites you most?" dropdown (Farming, Combat, Building, Collecting)
- **Submit Button:** "Join the Horde"
- **Social Proof:** "[X] necromancers already waiting"

---

### 7. Recruitment Section
**Purpose:** Attract team members to join the project

**Layout:** Dark panel with "We're Hiring" or "Join the Team" header

**Headline:** "Help Us Raise the Dead"
**Subtext:** "We're building something special and looking for passionate creators to join our undead army."

**Open Roles (Cards/List):**

| Role | Type | Description |
|------|------|-------------|
| **2D Artist / Illustrator** | Part-time/Contract | Create zombie characters, farm assets, and UI elements |
| **Pixel Artist / Animator** | Part-time/Contract | Bring zombies to life with animations and sprite work |
| **Game Developer (Unity/Godot)** | Part-time/Full-time | Build core farming and combat systems |
| **UI/UX Designer** | Contract | Design dark, intuitive interfaces for farm management |
| **Sound Designer** | Contract | Craft eerie soundscapes and satisfying SFX |
| **Community Manager** | Part-time | Build and engage our growing community |

**Each role card includes:**
- Role title
- Commitment level (full-time, part-time, contract)
- Brief description
- "Apply" button → opens form/email

**Application Form (or linked form):**
- Name
- Email
- Role interested in
- Portfolio/LinkedIn URL
- Brief message: "Why do you want to raise the dead with us?"

---

### 8. About / Vision Section
**Purpose:** Share the creative vision

**Layout:** Quote or manifesto style

> "Zombie Farm combines the cozy satisfaction of farming games with the dark thrill of commanding an undead army. We're creating a world where every zombie you grow has personality, every battle has stakes, and every farm tells a story."

- Team intro (if applicable)
- Inspiration callout: "Inspired by Stardew Valley, Plants vs Zombies, and classic tower defense"

---

### 9. Footer
**Purpose:** Links and socials

- Social links: Discord, Twitter/X, YouTube, TikTok
- Press kit link
- Contact email
- Copyright notice
- Privacy policy / Terms links

---

## Design Direction

### Visual Style
- **Color Palette:**
  - Primary: Deep purple (#2D1B4E), toxic green (#4ADE80), bone white (#F5F5DC)
  - Accents: Blood red (#DC2626), moonlight blue (#93C5FD)
  - Background: Dark grays and blacks with subtle fog/mist effects

- **Typography:**
  - Headlines: Gothic/horror-style font (e.g., "Nosifer", "Creepster", or custom)
  - Body: Clean, readable sans-serif for contrast (e.g., Inter, DM Sans)

- **Imagery:**
  - Hand-drawn or pixel art style consistent with game
  - Silhouettes and shadows used heavily
  - Subtle animations: floating particles, swaying plants, flickering lights

- **Tone:**
  - Dark humor, not pure horror
  - Playful spookiness (Tim Burton meets Stardew Valley)
  - Accessible despite dark theme

### Micro-interactions
- Buttons glow on hover (green toxic glow)
- Zombie cards have subtle idle animations
- Scroll-triggered animations for sections
- Fog/mist parallax effect on hero
- "Join" button could have a zombie hand reaching out

---

## Technical Stack Recommendations

| Layer | Technology |
|-------|------------|
| Framework | Next.js 14+ (App Router) or Astro |
| Styling | Tailwind CSS + custom CSS for effects |
| Animations | Framer Motion or GSAP |
| Forms | React Hook Form + email service (Resend, Mailchimp, ConvertKit) |
| Hosting | Vercel |
| Analytics | Posthog or Plausible |
| CMS (optional) | Sanity or Notion for managing job posts |

---

## Page Sections Summary

| Section | Priority | Notes |
|---------|----------|-------|
| Hero | P0 | First impression, must be strong |
| Core Features | P0 | Explains the game quickly |
| Waitlist Signup | P0 | Primary conversion goal |
| Recruitment | P0 | Team building goal |
| Zombie Showcase | P1 | Adds personality and interest |
| Game Loop Visual | P1 | Helps understanding |
| Key Features Grid | P2 | For deeper interest |
| About/Vision | P2 | Builds connection |
| Footer | P0 | Standard requirement |

---

## Content Needs

### Copy
- [ ] Hero headline and subheadline (finalized)
- [ ] Feature descriptions (4)
- [ ] Zombie personality lines (6-8)
- [ ] Recruitment role descriptions
- [ ] About/vision statement
- [ ] CTA button text variations

### Visual Assets
- [ ] Hero background art/illustration
- [ ] Zombie character art (6-8 types)
- [ ] Feature icons or illustrations
- [ ] Logo (if not already created)
- [ ] Favicon (skull, zombie hand, etc.)
- [ ] Social preview image (OG image)

### Technical
- [ ] Email collection integration
- [ ] Application form integration
- [ ] Analytics setup
- [ ] SEO meta tags

---

## Success Metrics

| Metric | Target |
|--------|--------|
| Waitlist signups | Track weekly growth |
| Recruitment applications | At least 5 quality applicants in first month |
| Page engagement | >60% scroll depth |
| Bounce rate | <50% |
| Social shares | Track referral traffic |

---

## Future Enhancements (Post-Launch)

- Playable demo embed
- Development blog/devlog section
- Community Discord widget
- Presskit page for media
- FAQ section
- Localization (if targeting international)

---

## Timeline Suggestion

| Phase | Duration | Deliverables |
|-------|----------|--------------|
| Design | 1-2 weeks | Wireframes, mockups, asset list |
| Development | 2-3 weeks | Responsive landing page |
| Content | Parallel | Copy, art assets gathered |
| Testing | 3-5 days | Cross-browser, mobile, forms |
| Launch | Day 0 | Deploy + announce |

---

## Notes

- The recruitment section is crucial for building the team early
- Dark theme should still be readable and accessible (WCAG contrast)
- Mobile experience is important - many users will share on social
- Consider a "Coming Soon" state if full page isn't ready
