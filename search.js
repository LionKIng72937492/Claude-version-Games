document.getElementById('hub-search').addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    let found = 0;
    document.querySelectorAll('.games-grid > .game-card').forEach((card) => {
      card.hidden = !card.textContent.toLowerCase().includes(q);
      if (!card.hidden) found++;
    });
    document.getElementById('hub-empty').hidden = found > 0;
  });
