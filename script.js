// Questo file contiene il comportamento della pagina.
// Il messaggio si vede nella console del browser (F12 → Console).
console.log('La pagina è pronta.');

// Gestisce il click sul pulsante "ciao"
document.getElementById('btnCiao').addEventListener('click', function() {
  document.getElementById('messaggio').textContent = 'ciao';
});
