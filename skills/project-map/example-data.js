// Sample data for testing the project map templates.
// Copy next to a template and rename to project-map-data.js.
window.MAP_FACTS = {
  "project": "Daily Quote Bot",
  "summary": "A bot that writes one short quote every evening and posts it for you.",
  "updated": "2026-11-30",
  "pieces": [
    {"id": "page", "name": "Control page", "kind": "screen", "what": "A web page where you read the latest quotes and press Post now.", "where": "web/index.html", "status": "working"},
    {"id": "writer", "name": "Quote writer", "kind": "code", "what": "Asks the AI for a short quote and tidies it up.", "where": "src/writer.js", "status": "working"},
    {"id": "poster", "name": "Posting bot", "kind": "bot", "what": "Takes the finished quote and publishes it on its own.", "where": "src/poster.js", "status": "building"},
    {"id": "library", "name": "Quote library", "kind": "data", "what": "Every quote written so far, so none are repeated.", "where": "data/quotes.json", "status": "working"},
    {"id": "ai", "name": "OpenAI", "kind": "service", "what": "The outside AI company that does the actual writing.", "where": "api.openai.com", "status": "working"},
    {"id": "timer", "name": "Evening timer", "kind": "schedule", "what": "Wakes the bot up every evening at 9pm.", "where": "cron/evening.yml", "status": "broken"},
    {"id": "log", "name": "Run diary", "kind": "file", "what": "A plain text diary of what the bot did each night.", "where": "logs/diary.txt", "status": "planned"},
    {"id": "social", "name": "Social network", "kind": "service", "what": "The website where the quote is finally posted.", "where": "outside service", "status": "planned"}
  ],
  "links": [
    {"from": "page", "to": "writer", "what": "asks for a new quote"},
    {"from": "timer", "to": "writer", "what": "wakes it up each evening"},
    {"from": "writer", "to": "ai", "what": "sends a writing request"},
    {"from": "writer", "to": "library", "what": "saves each quote"},
    {"from": "library", "to": "poster", "what": "hands over the newest quote"},
    {"from": "poster", "to": "social", "what": "publishes the quote"},
    {"from": "poster", "to": "log", "what": "writes down what happened"}
  ],
  "runs": [
    {"what": "Writes and posts one quote", "when": "every day at 9pm", "piece": "timer"},
    {"what": "Tidies old entries out of the diary", "when": "every Sunday morning", "piece": "log"}
  ],
  "keys": [
    {"name": "OPENAI_API_KEY", "service": "OpenAI", "used_by": ["writer"]},
    {"name": "SOCIAL_ACCESS_TOKEN", "service": "Social network", "used_by": ["poster"]}
  ],
  "phases": [
    {"name": "Phase 1: write quotes", "status": "done"},
    {"name": "Phase 2: post them automatically", "status": "now"},
    {"name": "Phase 3: pick the best quote by votes", "status": "later"}
  ]
};
