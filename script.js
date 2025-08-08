const fortunes = [
  "You are not lost. The page is.",
  "This void was meant for reflection.",
  "The stars say: ‘Try the homepage.’",
  "404? More like a metaphor for your life.",
  "A digital tumbleweed just rolled by.",
  "Nothing here but cosmic dust.",
  "You almost discovered a secret. Almost.",
  "Reality not found. Try again later.",
  "Your quest ends here… or does it?",
  "A glitch in the matrix, perhaps?",
  "This page was eaten by gremlins.",
  "404 — the oracle is on a break.",
  "The content you seek has ascended.",
  "Fate denied your request.",
  "You’ve entered the null dimension.",
  "The server has spoken: 'nah.'",
  "Nothing here but vibes.",
  "Page not found, but hope remains.",
  "You found the lost temple of 404.",
  "Turn back now, traveler."
];

document.getElementById("fortune").textContent =
  fortunes[Math.floor(Math.random() * fortunes.length)];