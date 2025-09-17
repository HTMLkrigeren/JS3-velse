// Oppgave1

document.getElementById("sjekkOpp1").addEventListener("click", function () {

    let minTekst = document.getElementById("inputOpp1").value;
    minTekst = minTekst.toLowerCase().split(" ")

    for (let i = 0; i < minTekst.length; i++) {
        minTekst[i] = minTekst[i][0].toUpperCase() + minTekst[i].slice(1);
    }
    console.log(minTekst.join(" "));
});

// Oppgave2

document.getElementById("sjekkOpp2").addEventListener("click", function () {

    let ordTekst = document.getElementById("inputOpp2").value;
    
    ordTekst = ordTekst.split(" ");

    console.log(ordTekst.length);
});

// Oppgave3

document.getElementById("sjekkOpp3").addEventListener("click", function () {

    let byttTekst = document.getElementById("inputOpp3").value;
    
    byttTekst = byttTekst.replaceAll("a", "@");

    console.log(byttTekst);
    
    
});

// Oppgave 4

document.getElementById("sjekkOpp4").addEventListener("click", function () {

    let sortTekst = document.getElementById("inputOpp4").value;

    sortTekst = sortTekst.split("").sort().join("");
    
    console.log(sortTekst);
    
    // let b = "b"

    // if (b < "c") {
    //     console.log("a");
    // } else {
    //     console.log("bb");
        
    // }
    
});

// Oppgave5


document.getElementById("sjekkOpp5").addEventListener("click", function () {

    let palTekst = document.getElementById("inputOpp5").value;

    let palTekstRev = palTekst.split("").reverse().join("");
    
    if (palTekst == palTekstRev) {
        console.log(true);
    } else {
        console.log(false);
        
    }
});

// Oppgave6

document.getElementById("sjekkOpp6").addEventListener("click", function () {

    let tekstTekst = document.getElementById("inputOpp6").value;
    let inputTegn = document.getElementById("inputTegnOpp6").value;
    let antallTegn = 0;

    for (let i = 0; i < tekstTekst.length; i++) {
        if (tekstTekst[i].toLowerCase() == inputTegn) {
            antallTegn++;
        }
    }

    console.log("teksten var " + tekstTekst + ", tegnet var " + inputTegn + ", og det var " + antallTegn + " " + inputTegn + "'er");
});

// Oppgave 7

document.getElementById("sjekkOpp7").addEventListener("click", function () {

    let tekstVokaler = document.getElementById("inputOpp7").value;
    let vokaler = "aeiouyåæø"
    let antallVokaler = 0;
    

    for (let i = 0; i < tekstVokaler.length; i++) {
        for (let o = 0; o < vokaler.length; o++) {
            if (tekstVokaler[i].toLowerCase() === vokaler[o]) {
                antallVokaler++;
            }
        }
    }
    console.log(antallVokaler);
    

//     console.log("Antall vokaler i " + tekstVokaler + " er " + antallVokaler);
});

// Oppgave 8

document.getElementById("sjekkOpp8").addEventListener("click", function () {

    let tekstGjenta = document.getElementById("inputOpp8").value;
    tekstGjenta = tekstGjenta.split("");
    let check = "ingen";

    // tekstGjenta.indexOf("a");
    // tekstGjenta.lastIndexOf("a");
    

    for (let i = 0; i < tekstGjenta.length; i++) {

        // console.log(tekstGjenta.indexOf(tekstGjenta[i]));

        // console.log(tekstGjenta.lastIndexOf(tekstGjenta[i]));

        // console.log("------------------------------------------");

        if (tekstGjenta.indexOf(tekstGjenta[i]) == tekstGjenta.lastIndexOf(tekstGjenta[i])) {
            check = tekstGjenta[i];
            break;
        } 
    }
    
    if (check == "ingen") {
        console.log(check);
    } else {
        console.log(check);
        
    }
});

// Oppgave 9

document.getElementById("sjekkOpp9").addEventListener("click", function () {

    let tekstPrivat = document.getElementById("inputOpp9").value;

    

    let split = tekstPrivat.indexOf("@");
    
    let tekstPrivat1 = tekstPrivat.slice(0, 4);
    
    let tekstPrivat2 = tekstPrivat.slice(4, split);

    let tekstPrivat3 = tekstPrivat.slice(split);

    tekstPrivat2 = tekstPrivat2.split("")

    for (let i = 0; i < tekstPrivat2.length; i++) {
        tekstPrivat2[i] = "*";
        
    }
    
    tekstPrivat2 = tekstPrivat2.join("");
    
    console.log(tekstPrivat1 + tekstPrivat2 + tekstPrivat3);

});

// Oppgave 10

document.getElementById("sjekkOpp10").addEventListener("click", function () {

    let tekstDomene = document.getElementById("inputOpp10").value;

    let split = tekstDomene.indexOf(".");

    let tekstDomene3 = tekstDomene.lastIndexOf("/")

    let tekstDomene1 = tekstDomene.lastIndexOf(".", split)

    let tekstDomene2 = tekstDomene.slice((tekstDomene1 + 1), tekstDomene3)
    

    console.log(tekstDomene2);
});

// Oppgave 11