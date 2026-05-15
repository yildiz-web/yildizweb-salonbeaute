const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const service = document.getElementById("service").value;
  const message = document.getElementById("message").value.trim();

  const whatsappNumber = "212699890818";

  const text =
    `Bonjour, je veux prendre un rendez-vous.%0A%0A` +
    `Nom : ${encodeURIComponent(name)}%0A` +
    `Téléphone : ${encodeURIComponent(phone)}%0A` +
    `Date : ${encodeURIComponent(date)}%0A` +
    `Heure : ${encodeURIComponent(time)}%0A` +
    `Service : ${encodeURIComponent(service)}%0A` +
    `Message : ${encodeURIComponent(message || "Aucun message")}`;

  window.open(`https://wa.me/${whatsappNumber}?text=${text}`, "_blank");
});
