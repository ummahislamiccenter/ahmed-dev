# Pillars of Islam for Kids 🕌

A simple, colorful website that teaches children the Five Pillars of Islam in Arabic. Click any sentence to hear it read aloud.

## Features

- A separate card for each pillar:
  1. Shahada (Declaration of Faith)
  2. Salah (Prayer)
  3. Zakat (Almsgiving)
  4. Sawm (Fasting in Ramadan)
  5. Hajj (Pilgrimage)
- Click-to-listen sentences using the Web Speech API
- The sentence being read is highlighted
- Stop button to silence the audio
- Right-to-left Arabic layout that works on phones and desktops

## Built With

- HTML5
- CSS3
- Vanilla JavaScript

## Getting Started

1. Download or clone this repository.
2. Open `index.html` in a modern browser such as Chrome or Edge.

No installation or build step is needed.

## Project Structure

```
├── index.html   # Page structure
├── style.css    # Styling
├── script.js    # Content and text-to-speech logic
└── README.md
```

## Adding Content

Edit the `pillars` array at the top of `script.js` to change or add sentences.

## Notes

- Audio requires an Arabic text-to-speech voice. If you hear nothing, add one in your device's language or speech settings.
- Automated pronunciation can make mistakes, so please listen to the sentences before using the site with children.
