# AI Language Converter (Node.js + Perplexity API)

This project is a production-ready Node.js + Express application that converts user text into:
- **Hindi** (pure Devanagari)
- **English** (proper English)
- **Hinglish** (Hindi written in English letters)

It includes a simple HTML/CSS frontend and a backend endpoint that calls the Perplexity API.

## Project Structure

```bash
.
├── server.js
├── routes/
│   └── convert.js
├── services/
│   └── perplexityService.js
├── public/
│   ├── index.html
│   └── style.css
├── .env
└── package.json
```

## Prerequisites

- Node.js 18+ (recommended)
- A valid Perplexity API key

## Setup Instructions

### 1) Install dependencies

```bash
npm install
```

### 2) Add your API key

Open `.env` and set:

```env
PERPLEXITY_API_KEY=your_actual_perplexity_api_key
PORT=3000
```

The application reads the key via:

```js
process.env.PERPLEXITY_API_KEY
```

### 3) Run the project

```bash
npm start
```

Then open:

- `http://localhost:3000`

## API Endpoint

### `POST /convert`

Request body:

```json
{
  "text": "Namaste, aap kaise ho?",
  "language": "English"
}
```

Valid language values:
- `Hindi`
- `English`
- `Hinglish`

Success response:

```json
{
  "success": true,
  "originalText": "Namaste, aap kaise ho?",
  "language": "English",
  "convertedText": "Hello, how are you?"
}
```

Error response (example):

```json
{
  "success": false,
  "error": "Input text is required and cannot be empty."
}
```

## Notes

- Uses async/await throughout backend code.
- Includes validation for empty input and unsupported languages.
- Returns structured JSON errors when API or validation fails.
- Designed as a clean, no-database service.
