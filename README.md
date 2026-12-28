# CCNA Flashcards

A clean, modern web-based flashcard app for studying **Cisco CCNA** material, styled after the popular Anki decks from **Jeremy's IT Lab**.

> Note: You said "Jason's IT Lab" — this is almost certainly **Jeremy's IT Lab**, the well-known free CCNA YouTube course that provides official Anki decks with each lesson.

## Features

- Beautiful 3D card flip animation
- Keyboard shortcuts (Space to flip, arrows to navigate)
- Shuffle, mark known (temporarily remove), reset
- Progress tracking
- Import your own JSON deck
- Dark theme optimized for long study sessions
- Fully responsive (works great on phone)

## Quick Start

1. Open `index.html` in any modern browser (or host the folder).
2. Start flipping cards with the sample CCNA deck included.

## Using the Full Jeremy's IT Lab Decks

The sample deck here uses publicly visible example cards from AnkiWeb shares of Jeremy's material. For the complete official decks (2000+ cards):

1. Go to Jeremy's IT Lab YouTube channel
2. Check video descriptions or his site for the current Anki download links
3. Or search AnkiWeb for "Jeremy's IT Lab CCNA"

### How to Import Your Own Cards

Export from Anki as notes, then convert to simple JSON:

```json
[
  {
    "front": "Your question here",
    "back": "Your answer here",
    "topic": "Optional topic"
  }
]
```

Or use this structure:

```json
{
  "cards": [ ... ]
}
```

Click **Import JSON** in the app.

## Keyboard Shortcuts

| Key       | Action          |
|-----------|-----------------|
| Space     | Flip card       |
| →         | Next card       |
| ←         | Previous card   |
| S         | Shuffle         |
| K         | Mark as known   |

## Hosting

This is a pure static site — no build step required. Just serve the folder with any web server (or open `index.html` directly).

Perfect for replacing a previous project (like a card game) in the same hosting setup.

---

Built for focused CCNA study. Good luck on the exam! 🚀
