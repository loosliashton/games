/**
 * Game directory for aloos.li
 *
 * Add a new game by appending an object to window.GAMES below.
 *
 * Supported fields:
 * - title (required): Display name of the game
 * - url (required): Full http/https URL (e.g., "https://example.aloos.li")
 * - description (optional): Short summary shown on the card
 * - players (optional): Player count label (e.g., "2+ players")
 * - tag (optional): Category badge (e.g., "Party", "Word", "Trivia")
 * - accent (optional): CSS hex color for card accent (e.g., "#10b981")
 * - icon (optional): Built-in icon ("fishbowl", "charades") or any emoji (e.g., "🎲")
 * - newTab (optional): Set to true to open in a new tab instead of the same tab
 */
window.GAMES = [
  {
    title: "Fishbowl",
    url: "https://fishbowl.aloos.li",
    description:
      "Three-round party guessing game: describe, act out, and give one-word clues.",
    players: "4+ players",
    accent: "#0ea5e9",
    icon: "fishbowl",
  },
  {
    title: "Charades",
    url: "https://charades.aloos.li",
    description:
      "One person guesses, the rest of the team acts it out. Guess as many words as you can.",
    players: "2+ players",
    accent: "#f97316",
    icon: "charades",
  },
];
