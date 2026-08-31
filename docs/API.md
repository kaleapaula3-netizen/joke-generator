# Joke Generator API Documentation

## Base URL

```
http://localhost:5000/api
```

## Endpoints

### 1. Get Random Joke

**Endpoint:** `GET /jokes/random`

**Description:** Fetches a random joke from the configured API source.

**Query Parameters:**
- `source` (optional): `jokeapi` or `official` (default: `jokeapi`)

**Example Request:**
```bash
curl http://localhost:5000/api/jokes/random?source=jokeapi
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "type": "single",
    "joke": "Why did the scarecrow win an award? He was outstanding in his field!",
    "source": "jokeapi"
  }
}
```

**Response (Error - 500):**
```json
{
  "success": false,
  "error": "Failed to fetch joke"
}
```

---

### 2. Get Jokes by Category

**Endpoint:** `GET /jokes/category/:category`

**Description:** Fetches a joke from a specific category.

**Path Parameters:**
- `category`: `general`, `programming`, `knock-knock`, `pun`, `spooky`, `christmas`

**Example Request:**
```bash
curl http://localhost:5000/api/jokes/category/programming
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": {
    "type": "single",
    "joke": "Why do programmers prefer dark mode? Because light attracts bugs!"
  }
}
```

**Response (Error - 400):**
```json
{
  "success": false,
  "error": "Invalid category. Valid categories: general, programming, knock-knock, pun"
}
```

---

### 3. Get Batch of Jokes

**Endpoint:** `GET /jokes/batch/:count`

**Description:** Fetches multiple random jokes at once.

**Path Parameters:**
- `count`: Number of jokes (max: 10)

**Example Request:**
```bash
curl http://localhost:5000/api/jokes/batch/5
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": [
    { "type": "single", "joke": "..." },
    { "type": "twopart", "setup": "...", "delivery": "..." }
  ],
  "count": 2
}
```

---

### 4. Get Supported Categories

**Endpoint:** `GET /categories`

**Description:** Returns a list of all supported joke categories.

**Example Request:**
```bash
curl http://localhost:5000/api/categories
```

**Response (Success - 200):**
```json
{
  "success": true,
  "data": [
    "general",
    "programming",
    "knock-knock",
    "pun",
    "spooky",
    "christmas"
  ]
}
```

---

### 5. Health Check

**Endpoint:** `GET /health`

**Description:** Checks if the API is running.

**Example Request:**
```bash
curl http://localhost:5000/api/health
```

**Response (Success - 200):**
```json
{
  "status": "OK",
  "message": "Joke Generator API is running",
  "timestamp": "2026-08-31T12:00:00.000Z"
}
```

---

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 400 | Bad Request | Invalid parameters |
| 404 | Not Found | Endpoint not found |
| 500 | Internal Server Error | Server error |

## Response Format

All responses follow this format:

**Success:**
```json
{
  "success": true,
  "data": { ... }
}
```

**Error:**
```json
{
  "success": false,
  "error": "Error message"
}
```

## External APIs Used

- **JokeAPI**: https://jokeapi.dev/
- **Official Joke API**: https://official-joke-api.appspot.com/

## Rate Limiting

Currently, no rate limiting is implemented. However, the external APIs may have their own rate limits.

## CORS

CORS is enabled for all origins. You can modify this in `server.js`:

```javascript
app.use(cors());
// or
app.use(cors({ origin: 'http://localhost:3000' }));
```
