
// =====================================
// 1. MENU MOBILE
// =====================================

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Ouvrir et fermer le menu
menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("active");

    const menuOuvert = navLinks.classList.contains("active");

    menuToggle.textContent = menuOuvert ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", menuOuvert);

    menuToggle.setAttribute(
        "aria-label",
        menuOuvert ? "Fermer le menu" : "Ouvrir le menu"
    );

});

// Fermer le menu après un clic sur un lien
navLinks.querySelectorAll("a").forEach(function(lien) {

    lien.addEventListener("click", function() {
        fermerMenu();
    });

});

// Fonction pour fermer le menu
function fermerMenu() {

    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

    menuToggle.setAttribute("aria-label", "Ouvrir le menu");

}


// =====================================
// 2. ANIMATIONS AU DÉFILEMENT
// =====================================

// Récupérer tous les éléments à animer
const elementsReveal = document.querySelectorAll(".reveal");

// Observer les éléments qui entrent dans l'écran
const observateur = new IntersectionObserver(function(entrees) {

    entrees.forEach(function(entree) {

        if (entree.isIntersecting) {

            entree.target.classList.add("visible");

            observateur.unobserve(entree.target);

        }

    });

}, {
    threshold: 0.15
});

// Observer chaque élément
elementsReveal.forEach(function(element) {

    observateur.observe(element);

});


// =====================================
// 3. FAQ INTERACTIVE
// =====================================

const questionsFAQ = document.querySelectorAll(".faq-question");

questionsFAQ.forEach(function(question) {

    question.addEventListener("click", function() {

        const faqItem = question.parentElement;
        const reponse = faqItem.querySelector(".faq-answer");

        const dejaOuvert = faqItem.classList.contains("open");

        // Fermer toutes les autres réponses
        document.querySelectorAll(".faq-item").forEach(function(item) {

            item.classList.remove("open");

            item.querySelector(".faq-answer").style.maxHeight = null;

            item.querySelector(".faq-question")
                .setAttribute("aria-expanded", "false");

        });

        // Ouvrir la réponse sélectionnée
        if (!dejaOuvert) {

            faqItem.classList.add("open");

            reponse.style.maxHeight = reponse.scrollHeight + "px";

            question.setAttribute("aria-expanded", "true");

        }

    });

});


// =====================================
// 4. FORMULAIRE DE CONTACT
// =====================================

const formulaire = document.getElementById("contactForm");

const confirmation = document.getElementById("confirmation");

formulaire.addEventListener("submit", function(event) {

    // Empêcher le rechargement de la page
    event.preventDefault();

    // Récupérer les valeurs
    const nom = document.getElementById("nom").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    // Vérifier le nom
    if (nom.length < 2) {

        confirmation.textContent =
            "Veuillez saisir un nom valide.";

        confirmation.style.color = "red";

        return;

    }

    // Vérifier le message
    if (message.length < 10) {

        confirmation.textContent =
            "Votre message doit contenir au moins 10 caractères.";

        confirmation.style.color = "red";

        return;

    }

    // Afficher la confirmation
    confirmation.textContent =
        "Merci " + nom + " ! Votre message est prêt à être envoyé.";

    confirmation.style.color = "green";

    // Afficher les informations dans la console
    console.log("Nom :", nom);

    console.log("Email :", email);

    console.log("Message :", message);

    // Vider le formulaire
    formulaire.reset();

});

// Effacer le message de confirmation
// lorsque l'utilisateur recommence à écrire
formulaire.addEventListener("input", function() {

    confirmation.textContent = "";

});


// =====================================
// 5. BOUTON RETOUR EN HAUT
// =====================================

const backToTop = document.getElementById("backToTop");

// Surveiller le défilement de la page
window.addEventListener("scroll", function() {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

// Remonter en haut de la page
backToTop.addEventListener("click", function() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});



