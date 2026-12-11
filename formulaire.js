// Formulaires de contact. data-endpoint vide = démonstration (rien n'est envoyé).
// Pour brancher : coller l'URL d'un service de formulaires (Tally, Formspree, Web3Forms…) dans data-endpoint.
document.querySelectorAll("form.contact-form").forEach(function (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var msg = form.querySelector(".form-msg");
    var url = form.dataset.endpoint;
    msg.style.display = "block";
    if (!url) {
      msg.textContent = "Site en démonstration : le formulaire n'est pas encore branché, rien n'a été envoyé.";
      return;
    }
    var data = new FormData(form);
    data.append("sujet", form.dataset.sujet || "");
    msg.textContent = "Envoi en cours…";
    fetch(url, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then(function (r) {
        if (!r.ok) throw new Error(r.status);
        form.reset();
        msg.textContent = "Merci, votre demande est bien partie. Réponse sous 48 h.";
      })
      .catch(function () {
        msg.textContent = "L'envoi a échoué. Merci de réessayer un peu plus tard.";
      });
  });
});
