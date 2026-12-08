
const valoareInput = document.getElementById("valoare");
const trimiteButton = document.getElementById("trimite");
const lista = document.getElementById("lista");

// Recuperam activitatile salvate anterior
let activitati = JSON.parse(
    localStorage.getItem("primaAplicatie.activitati")
) || [];

// Salvam vectorul in localStorage
function salveazaActivitati() {
    localStorage.setItem(
        "primaAplicatie.activitati",
        JSON.stringify(activitati)
    );
}

// Adaugam o activitate noua
function adaugareElement() {
    const text = valoareInput.value.trim();

    if (text === "") {
        alert("Te rog sa introduci ceva");
        return;
    }

    activitati.push(text);

    salveazaActivitati();
    afiseazaActivitati();

    valoareInput.value = "";
}

// Afisam toate activitatile din vector
function afiseazaActivitati() {
    lista.innerHTML = "";

    for (let i = 0; i < activitati.length; i++) {

        const element = document.createElement("li");

        const paragraf = document.createElement("p");
        paragraf.textContent = activitati[i];

        const editButon = document.createElement("button");
        editButon.textContent = "Editeaza-ma";

        const stergeButon = document.createElement("button");
        stergeButon.textContent = "Sterge-ma";

        // Stergerea unei activitati
        stergeButon.addEventListener("click", function() {
            activitati.splice(i, 1);

            salveazaActivitati();
            afiseazaActivitati();
        });

        // Editarea unei activitati
        editButon.addEventListener("click", function() {
            let editare = prompt(
                "Introdu noua valoare",
                activitati[i]
            );

            if (editare !== null && editare.trim() !== "") {
                activitati[i] = editare.trim();

                salveazaActivitati();
                afiseazaActivitati();
            }
        });

        element.appendChild(paragraf);
        element.appendChild(editButon);
        element.appendChild(stergeButon);

        lista.appendChild(element);
    }
}

trimiteButton.addEventListener("click", adaugareElement);

// Afisam activitatile la deschiderea paginii
afiseazaActivitati();