let domaine = document.getElementById("domaine");
let resultat = document.getElementById("resultat");

domaine.addEventListener("change", function() {
    if (domaine.value === "") {
        alert("Veuillez choisir un domaine.");
        resultat.textContent = "Aucun domaine choisi";
    }
    else {
        alert("Domaine choisi : " + domaine.value);
        resultat.textContent = "Votre domaine : " + domaine.value;
    }
});