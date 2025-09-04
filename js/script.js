const lampadinaAccesa = document.getElementById("lampadinaAccesa");

const lampadinaSpenta = document.getElementById("lampadinaSpenta");

const bottone = document.getElementById("bottone");

bottone.addEventListener('click', cambiaImmagine);

function cambiaImmagine() {
  if (lampadinaSpenta.classList.contains("spenta")) {

    lampadinaSpenta.classList.remove("spenta");
    lampadinaSpenta.classList.add("accesa");

    lampadinaAccesa.classList.remove("accesa");
    lampadinaAccesa.classList.add("spenta");

    bottone.textContent = "Spegni";

  } else {

    lampadinaAccesa.classList.remove("spenta");
    lampadinaAccesa.classList.add("accesa");

    lampadinaSpenta.classList.remove("accesa");
    lampadinaSpenta.classList.add("spenta");

    bottone.textContent = "Accendi";
  }
}