AOS.init({
  duration: 900, // lama animasi (ms)
  once: true, // animasi hanya sekali, tidak mengulang saat scroll naik
  offset: 80, // mulai animasi 80px sebelum elemen masuk layar
  easing: "ease-out-cubic",
});

const form = document.getElementById("rsvp-form");
const thanks = document.getElementById("rsvp-thanks");
const thanksName = document.getElementById("thanks-name");
const thanksText = document.getElementById("thanks-text");
const guestsField = document.getElementById("guests-field");
const guestsSelect = document.getElementById("guests");
const resetBtn = document.getElementById("rsvp-reset");

// Sembunyikan "Number of guests" jika tamu memilih tidak hadir
function updateGuestsField() {
  const declined = form.elements["attending"].value === "no";
  guestsField.classList.toggle("hidden", declined);
  guestsSelect.disabled = declined;
}

form.addEventListener("change", updateGuestsField);

// Saat tombol Send RSVP ditekan (browser sudah memvalidasi field "required")
form.addEventListener("submit", (event) => {
  event.preventDefault(); // cegah halaman reload

  const data = new FormData(form);
  const name = String(data.get("name")).trim();
  const attending = data.get("attending") === "yes";

  thanksName.textContent = name;
  thanksText.textContent = attending
    ? "We can't wait to celebrate with you!"
    : "We will miss you, but thank you for letting us know.";

  form.classList.add("hidden");
  thanks.classList.remove("hidden");
});

// Tombol "Change my response": kembali ke form
resetBtn.addEventListener("click", () => {
  form.reset();
  updateGuestsField();
  thanks.classList.add("hidden");
  form.classList.remove("hidden");
});
