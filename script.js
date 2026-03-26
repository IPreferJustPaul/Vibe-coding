// Niz brojeva karata
const brojeviKarata = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14];

// Niz znakova
const znakoviKarata = [
  { naziv: "pik", simbol: "♠", vrednost: 4 },
  { naziv: "herc", simbol: "♥", vrednost: 3 },
  { naziv: "karo", simbol: "♦", vrednost: 2 },
  { naziv: "tref", simbol: "♣", vrednost: 1 },
];

// Niz boja
const bojeKarata = [
  { naziv: "crvena", cssBoja: "crimson", vrednost: 4 },
  { naziv: "plava", cssBoja: "royalblue", vrednost: 3 },
  { naziv: "zelena", cssBoja: "seagreen", vrednost: 2 },
  { naziv: "crna", cssBoja: "black", vrednost: 1 },
];

// Objekti za igrače
let igrac1 = {
  broj: null,
  znak: null,
  boja: null,
};

let igrac2 = {
  broj: null,
  znak: null,
  boja: null,
};

// Elementi
const btnCall1 = document.getElementById("btnCall1");
const btnCheck1 = document.getElementById("btnCheck1");
const btnFold1 = document.getElementById("btnFold1");

const btnCall2 = document.getElementById("btnCall2");
const btnCheck2 = document.getElementById("btnCheck2");
const btnFold2 = document.getElementById("btnFold2");

const btnPrikazi = document.getElementById("btnPrikazi");
const btnReset = document.getElementById("btnReset");
const rezultatDiv = document.getElementById("rezultat");
const ruka1Div = document.getElementById("ruka1");
const ruka2Div = document.getElementById("ruka2");

// Klasa za Kartu
class Karta {
  constructor(broj, znak, boja) {
    this.broj = broj;
    this.znak = znak;
    this.boja = boja;
  }
}

// Funkcija za prikazivanje ruke od dve karte
function prikaziRuku(kontejner, karte) {
  kontejner.innerHTML = ""; // Očisti prethodne karte

  karte.forEach((karta) => {
    const kartaDiv = document.createElement("div");
    kartaDiv.className = "karta";

    // Proveri da li je znak crven (herc, karo)
    const isCrvena = karta.znak.naziv === "herc" || karta.znak.naziv === "karo";
    kartaDiv.classList.add(isCrvena ? "crvena-karta" : "crna-karta");

    // Pretvori specijalne brojeve u slova za Q, J, K, A
    let prikazBroja = karta.broj;
    if (karta.broj === 1 || karta.broj === 14) prikazBroja = "A";
    if (karta.broj === 11) prikazBroja = "J";
    if (karta.broj === 12) prikazBroja = "Q";
    if (karta.broj === 13) prikazBroja = "K";

    const iznad = document.createElement("div");
    iznad.className = "karta-iznad";
    iznad.innerHTML = `${prikazBroja}<br>${karta.znak.simbol}`;

    const sredina = document.createElement("div");
    sredina.className = "karta-sredina";
    sredina.innerHTML = karta.znak.simbol;

    const ispod = document.createElement("div");
    ispod.className = "karta-ispod";
    ispod.innerHTML = `${prikazBroja}<br>${karta.znak.simbol}`;

    kartaDiv.appendChild(iznad);
    kartaDiv.appendChild(sredina);
    kartaDiv.appendChild(ispod);

    kontejner.appendChild(kartaDiv);
  });
}

// Demo funkcija za kreiranje nasumične karte pri testiranju UI
function generisiNasumicnuKartu() {
  const isRandomBroj = Math.floor(Math.random() * brojeviKarata.length);
  const isRandomZnak = Math.floor(Math.random() * znakoviKarata.length);
  return new Karta(brojeviKarata[isRandomBroj], znakoviKarata[isRandomZnak], bojeKarata[0]);
}

// Ove funkcije za odabir karata su privremeno uklonjene
// pošto prelazimo na nov interfejs sa dugmićima (Call, Check, Fold).


// Funkcija proverava da li su obe karte kompletno izabrane
function daLiSuKarteSpremne() {
  const igrac1Spreman =
    igrac1.broj !== null && igrac1.znak !== null && igrac1.boja !== null;
  const igrac2Spreman =
    igrac2.broj !== null && igrac2.znak !== null && igrac2.boja !== null;

  return igrac1Spreman && igrac2Spreman;
}

// Funkcija za prikaz karte kao tekst
function kartaUTekst(karta) {
  return `${karta.broj} ${karta.znak.simbol} (${karta.znak.naziv}, ${karta.boja.naziv})`;
}

// Funkcija za poređenje karata
function odrediPobednika() {
  // 1. poređenje broja
  if (igrac1.broj > igrac2.broj) {
    return "Igrač 1";
  }
  if (igrac2.broj > igrac1.broj) {
    return "Igrač 2";
  }

  // 2. ako su brojevi isti, poredi se znak
  if (igrac1.znak.vrednost > igrac2.znak.vrednost) {
    return "Igrač 1";
  }
  if (igrac2.znak.vrednost > igrac1.znak.vrednost) {
    return "Igrač 2";
  }

  // 3. ako su i znakovi isti, poredi se boja
  if (igrac1.boja.vrednost > igrac2.boja.vrednost) {
    return "Igrač 1";
  }
  if (igrac2.boja.vrednost > igrac1.boja.vrednost) {
    return "Igrač 2";
  }

  return "Nerešeno";
}

// Funkcija za prikaz rezultata
function prikaziRezultat() {
  if (!daLiSuKarteSpremne()) {
    rezultatDiv.innerHTML = `
            <p>Morate izabrati broj, znak i boju za oba igrača.</p>
        `;
    return;
  }

  const pobednik = odrediPobednika();

  rezultatDiv.innerHTML = `
        <p><strong>Igrač 1:</strong> ${kartaUTekst(igrac1)}</p>
        <p><strong>Igrač 2:</strong> ${kartaUTekst(igrac2)}</p>
        <p class="pobednik"><strong>Pobednik:</strong> ${pobednik}</p>
    `;
}

// Funkcija za reset
function resetujIgru() {
  igrac1 = {
    broj: null,
    znak: null,
    boja: null,
  };

  igrac2 = {
    broj: null,
    znak: null,
    boja: null,
  };

  const selektovanaPolja = document.querySelectorAll(".selektovano");
  for (let i = 0; i < selektovanaPolja.length; i++) {
    selektovanaPolja[i].classList.remove("selektovano");
  }

  rezultatDiv.innerHTML = `
        <p>Igrač 1: /</p>
        <p>Igrač 2: /</p>
        <p class="pobednik">Pobednik: /</p>
    `;
}

// Početno crtanje izbačeno jer su izbačeni divovi za biranje karata
function pocetniPodeliRuke() {
  const rukaIgraca1 = [generisiNasumicnuKartu(), generisiNasumicnuKartu()];
  const rukaIgraca2 = [generisiNasumicnuKartu(), generisiNasumicnuKartu()];

  prikaziRuku(ruka1Div, rukaIgraca1);
  prikaziRuku(ruka2Div, rukaIgraca2);
}

pocetniPodeliRuke();

// Ovde možete dodati dogadjaje za Call, Check, Fold dugmiće


// Dogadjaji
btnPrikazi.addEventListener("click", prikaziRezultat);
btnReset.addEventListener("click", resetujIgru);