const sayac = document.querySelector(".sayac");
const sayacDegeri = document.querySelector("#sayacId")
const otuzucButonu = document.querySelector("#otuzuc")
const doksandokuz = document.querySelector("#doksandokuz")
const yuz = document.querySelector("#yuz")
const sonsuz = document.querySelector("#sonsuz")
const adetBelirtici = document.querySelector(".adet-belirtici");
const geriAlButonu = document.querySelector("#geriAlButonu")
const sifirlaButonu = document.querySelector("#sifirlaButonu")
const zikir1 = document.querySelector("#zikir1")
const zikir2 = document.querySelector("#zikir2")
const zikir3 = document.querySelector("#zikir3")
const zikir4 = document.querySelector("#zikir4")
const zikir5 = document.querySelector("#zikir5")
const zikir6 = document.querySelector("#zikir6")
const zikir7 = document.querySelector("#zikir7")
const zikir8 = document.querySelector("#zikir8")
const zikir9 = document.querySelector("#zikir9")
const zikir10 = document.querySelector("#zikir10")
const turkceAd = document.querySelector("#one")
const arapcaAd = document.querySelector(".two")
const meali = document.querySelector(".three")
const clickSesi = new Audio("clickSesi.mp3")
const ayet = document.querySelector(".ayet")
const ayetMeali = document.querySelector(".ayetMeali")
const ayetBilgisi = document.querySelector(".ayetBilgisi")



import { zikirler } from "./zikirler.js";
import { ayetler } from "./zikirler.js";

sayac.addEventListener("click", function(e){
  sayacArttır(),
  sayac.classList.add("efekt");
  clickSesi.currentTime = 0;
  clickSesi.play();

});

otuzucButonu.addEventListener("click", function (e) {
  adetBelirtici.textContent = "/ 33";
})
doksandokuz.addEventListener("click", function (e) {
  adetBelirtici.textContent = "/ 99";
})
yuz.addEventListener("click", function (e) {
  adetBelirtici.textContent = "/100";
})
sonsuz.addEventListener("click", function (e) {
  adetBelirtici.textContent = "∞"
})
geriAlButonu.addEventListener("click", function (e) {
  if (sayacDegeri.textContent != 0) {
    sayacDegeri.textContent = Number(sayacDegeri.textContent) - 1;
  }
})
sifirlaButonu.addEventListener("click", function (e) {
  sayacDegeri.textContent = 0;
})

zikir1.addEventListener("click", function (e) {
  zikirSec(0)
})
zikir2.addEventListener("click", ()=> zikirSec(1))
zikir3.addEventListener("click", ()=> zikirSec(2))
zikir4.addEventListener("click", ()=> zikirSec(3))
zikir5.addEventListener("click", ()=> zikirSec(4))
zikir6.addEventListener("click", ()=> zikirSec(5))
zikir7.addEventListener("click", ()=> zikirSec(6))
zikir8.addEventListener("click", ()=> zikirSec(7))
zikir9.addEventListener("click", ()=> zikirSec(8))
zikir10.addEventListener("click", ()=> zikirSec(9))


function zikirSec(index) {
  turkceAd.textContent = (zikirler[index].turkceIsim);
  arapcaAd.textContent = (zikirler[index].arapcaIsim);
  meali.textContent = (zikirler[index].anlamı);
  ayetiKerimeKoy(index);
}

function ayetiKerimeKoy(index){
  ayet.textContent = ayetler[index].ayetiKerime;
  ayetMeali.textContent = ayetler[index].ayetMeali;
  ayetBilgisi.textContent = ayetler[index].hangiAyet;

}


function sayacArttır(e) {
  sayacDegeri.textContent = Number(sayacDegeri.textContent) + 1;
  adetHesabi();
}

function adetHesabi() {
  if (adetBelirtici.textContent === "/ 33") {
    if (sayacDegeri.textContent == 34) {
      sayacDegeri.textContent = 1;
    }
  }
  else if (adetBelirtici.textContent === "/ 99") {
    if (sayacDegeri.textContent == 100) {
      sayacDegeri.textContent = 1;
    }
  }
  else if (adetBelirtici.textContent === "/ 100") {
    if (sayacDegeri.textContent == 101) {
      sayacDegeri.textContent = 1;
    }
  }
  else if (adetBelirtici.textContent === "∞") {
  }




}

// if (sayacDegeri.textContent==34){
//   sayacDegeri.textContent = 1;
// }