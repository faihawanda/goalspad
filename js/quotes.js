// semua quotes yang mau dimunculin.
const quotes = [
    "“Focus on the next step, not the whole mountain.”",
    "“Small progress is still progress.”",
    "“Discipline beats motivation.”",
    "“You don’t need to be perfect, just consistent.”",
    "“Success is built on daily habits.”"
  ];
  
  // target elementnya.
  const quoteElement = document.getElementById("dynamicQuote");
  
  let index = 0;
  
  // untuk ganti qoutesnya
  function changeQuote() {
    // fade-out pas mau ganti
    quoteElement.style.opacity = 0;
  
    setTimeout(() => {
      index = (index + 1) % quotes.length;
      quoteElement.innerHTML = quotes[index];
  
      // fade-in pas mau masak.
      quoteElement.style.opacity = 1;
    }, 600); // sama dengan transition di CSS
  }
  
  // set waktu nya 24jam (seharian)
  setInterval(changeQuote, 86400000);
  