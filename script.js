const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const bookingForm = document.querySelector(".booking-form");

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open") ?? false;
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav?.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    nav.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  }
});

bookingForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(bookingForm);
  const subject = encodeURIComponent("Demande de reservation - TEMI CARS");
  const body = encodeURIComponent(
    [
      "Bonjour TEMI CARS,",
      "",
      "Je souhaite demander une reservation.",
      "",
      `Date de depart : ${formData.get("depart")}`,
      `Date de retour : ${formData.get("retour")}`,
      `Type de vehicule : ${formData.get("vehicule")}`,
      `Telephone : ${formData.get("telephone")}`,
      "",
      "Merci de me confirmer la disponibilite.",
    ].join("\n"),
  );

  window.location.href = `mailto:?subject=${subject}&body=${body}`;
});
