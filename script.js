// ===== Menu mobile =====
const boutonMenu = document.querySelector('#menuToggle'); // Bouton ☰
const menu = document.querySelector('#menu');             // Liste des liens

// Ouvre ou ferme le menu et prévient les lecteurs d'écran (aria-expanded)
function basculerMenu(ouvert) {
  menu.classList.toggle('open', ouvert);
  boutonMenu.setAttribute('aria-expanded', String(ouvert));
}

// Clic sur ☰ : on inverse l'état du menu
boutonMenu.addEventListener('click', function () {
  basculerMenu(!menu.classList.contains('open'));
});

// Clic sur un lien du menu : on referme le menu
document.querySelectorAll('#menu a').forEach(function (lien) {
  lien.addEventListener('click', function () {
    basculerMenu(false);
  });
});

// ===== Formulaire de réservation =====
const champDate = document.querySelector('#date');             // Champ "date souhaitée"
const formulaire = document.querySelector('#bookingForm');     // Le formulaire
const message = document.querySelector('#formMessage');       // Message de confirmation

// Empêche de choisir une date passée (min = aujourd'hui, corrigé du fuseau horaire)
const aujourdhui = new Date();
const decalage = aujourdhui.getTimezoneOffset() * 60000;
champDate.min = new Date(aujourdhui.getTime() - decalage).toISOString().split('T')[0];

// À l'envoi : on vérifie les champs, puis on affiche le message (sans recharger la page)
formulaire.addEventListener('submit', function (e) {
  e.preventDefault();                  // Empêche le rechargement de la page
  if (!formulaire.reportValidity()) return; // Arrête si un champ est invalide
  message.style.display = 'block';     // Affiche la confirmation
});