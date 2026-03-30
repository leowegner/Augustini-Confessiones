# Augustini Confessiones

A beautiful multilingual reader for Augustine's Confessions.

## Features

- Read the Latin text of Augustine's Confessions
- Choose translations in English, Spanish, German, or French
- Three reading layouts:
  - **Side by side**: Latin and translation in parallel columns
  - **Interlinear**: Latin text followed by translation
  - **Translation only**: Just the translation

## Current Status

- ✅ Book I (all 20 chapters) - Latin text complete
- ⏳ Books II-XIII - Awaiting content

## How to Use

1. Open `index.html` in your web browser
2. Select a book from the "Liber" dropdown
3. Choose a translation language (or "Latin only")
4. Select your preferred layout

## Structure

- `index.html` - Main page
- `styles.css` - Styling
- `app.js` - Application logic
- `data.js` - Data structure initialization
- `book1-data.js` - Book I chapters 1-6
- `book1-chapters-7-20.js` - Book I chapters 7-20

## Adding More Books

To add additional books (II-XIII), create new data files following the same pattern:
- `book2-data.js`, `book3-data.js`, etc.
- Include them in `index.html` script tags
- Enable the corresponding option in the book selector

## Adding Translations

Translations can be added to each chapter object:

```javascript
{
    number: 1,
    latin: "...",
    translations: {
        en: "English translation...",
        es: "Traducción española...",
        de: "Deutsche Übersetzung...",
        fr: "Traduction française..."
    }
}
```
