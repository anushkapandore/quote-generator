const quotes = [
  "Believe in yourself 💪",
  "You can do anything 🚀",
  "Success starts with consistency 🔥",
  "Dream big, work hard 🌟",
  "Don't stop until you're proud 👏",
  "Push yourself, no one else will 🧠",
  "Small steps every day 📈"
];

const colors = [
  "linear-gradient(135deg, #667eea, #764ba2)",
  "linear-gradient(135deg, #ff758c, #ff7eb3)",
  "linear-gradient(135deg, #43cea2, #185a9d)",
  "linear-gradient(135deg, #f7971e, #ffd200)",
  "linear-gradient(135deg, #00c6ff, #0072ff)"
];

function generateQuote() {
  const quoteText = document.getElementById("quote");

  quoteText.style.transform = "scale(0.8)";
  quoteText.style.opacity = 0;

  setTimeout(() => {
    let randomIndex = Math.floor(Math.random() * quotes.length);
    quoteText.innerText = quotes[randomIndex];

    quoteText.style.transform = "scale(1)";
    quoteText.style.opacity = 1;
  }, 300);
}