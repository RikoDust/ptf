// js/contact.js

// Remplace par ta clé publique (EmailJS > Account > General)
emailjs.init({ publicKey: "TA_PUBLIC_KEY" });

const form = document.getElementById("contactForm");
const modal = document.getElementById("modal");
const modalMessage = document.getElementById("modalMessage");
const closeModal = document.getElementById("closeModal");
const submitBtn = form.querySelector('button[type="submit"]');

function openModal(text) {
  modalMessage.textContent = text;
  modal.style.display = "flex";
  closeModal.focus();
}

function hideModal() {
  modal.style.display = "none";
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  form.classList.add("was-validated");
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const originalText = submitBtn.textContent;
  submitBtn.disabled = true;
  submitBtn.textContent = "Envoi en cours…";

  emailjs
    .sendForm("service_ej67eb9", "template_4kc29wd", this)
    .then(() => {
      openModal("Message envoyé avec succès ! ✅");
      form.reset();
      form.classList.remove("was-validated");
    })
    .catch((error) => {
      console.error("Erreur EmailJS :", error);
      openModal("Erreur lors de l'envoi du message ❌");
    })
    .finally(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    });
});

// Fermer la modale
closeModal.addEventListener("click", hideModal);

modal.addEventListener("click", (e) => {
  if (e.target === modal) hideModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.style.display === "flex") hideModal();
});
