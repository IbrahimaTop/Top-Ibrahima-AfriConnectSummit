document.addEventListener("DOMContentLoaded", () => {

    /* 1. MENU BURGER MOBILE */
    const menuToggle =
        document.querySelector(".menu-toggle");
    const navLinks =
        document.querySelector(".nav-links");

    if (menuToggle && navLinks) {

        // Au clic on ajoute/enléve la classe "active"
        // pour ouvrir/fermer le menu et animer le burger
        menuToggle.addEventListener("click", () => {
            menuToggle.classList.toggle("active");
            navLinks.classList.toggle("active");
        });
    }

    /* 2. BOUTON DARK/LIGHT MODE */
    const themeToggle =
        document.querySelector(".theme-toggle");
    const body = document.body;

    // 1. Au chargement : on récupère le thème sauvegardé
    if (localStorage.getItem("theme") === "dark") {

        body.classList.add("dark-mode");
    }

    // 2. Au clic : on change le thème et on le sauvegarde
    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            body.classList.toggle("dark-mode");

            // On sauvegarde le choix dans le navigateur
            if (body.classList.contains("dark-mode")) {

                localStorage.setItem("theme", "dark");

            } else {
                localStorage.setItem("theme", "light");
            }
        });

    }

    /* 3. COMPTE A REBOURS EVENEMENT */
    const dateEvenement = new
        Date("2026-12-31T08:00:00").getTime();

    let compteur;

    function
        mettreAJourCompteRebours() {
        const maintenant = new
            Date().getTime();

        const difference =
            dateEvenement - maintenant;

        // Si la date est passée : on bloque à 00
        if (difference <= 0) {

            document.getElementById("jours").textContent = "00"

            document.getElementById("heures").textContent = "00"

            document.getElementById("minutes").textContent = "00"

            document.getElementById("secondes").textContent = "00";

            clearInterval(compteur); // On arrete le timer
            return;
        }

        // Calcul du temps restant
        const jours =
            Math.floor(difference / (1000 * 60 * 60 * 24));

        const heures = Math.floor(
            (difference % (1000 * 60 * 60 * 24)) /
            (1000 * 60 * 60));

        const minutes = Math.floor((difference % (1000 * 60 * 60)) /
            (1000 * 60)
        );

        const secondes = Math.floor((difference % (1000 * 60)) /
            1000);

        // Affichage avec 2 chiffres : 05 au lieu de 5
        document.getElementById("jours").textContent =
            String(jours).padStart(2, "0");

        document.getElementById("heures").textContent =
            String(heures).padStart(2, "0");

        document.getElementById("minutes").textContent =
            String(minutes).padStart(2, "0");

        document.getElementById("secondes").textContent =
            String(secondes).padStart(2, "0");

    }
    // On lance le compteur seulement si l'élément existe sur la page
    const joursElement =
        document.getElementById("jours");
    if (joursElement) {

        mettreAJourCompteRebours(); // Lancement immédiat

        compteur =
            setInterval(mettreAJourCompteRebours, 1000);  // Mise à jour chaque seconde
    }

    /* 4. ANIMATION CHIFFRES CLES AU SCROLL */
    const stats =
        document.querySelector("#stats");

    const compteurs =
        document.querySelectorAll(".stat-num");
    const valeurs = [1200, 48, 3, 12]; // Objectif de chaque compteur

    let animationFaite = false; // Pour ne lancer qu'une seule fois

    function lancerCompteurs() {
        if (animationFaite) return;

        animationFaite = true;

        compteurs.forEach(function (compteur, index) {

            let nombre = 0;

            const objectif = valeurs[index];

            const vitesse = objectif / 100; // 100 étapes pour arriver à l'objectif

            function compter() {
                nombre += vitesse;

                if (nombre < objectif) {

                    compteur.textContent = Math.floor(nombre);

                    requestAnimationFrame(compter); // Animation fluide
                } else {
                    compteur.textContent = objectif; // Valeur finale
                }
            }
            compter();
        });
    }
    if (stats) {

        // Vérifie si la section "stats" est visible à l'écran
        function verifierCompteurs() {
            const position =
                stats.getBoundingClientRect().top;

            if (position < window.innerHeight - 100) { // 100px avant d'arriver
                lancerCompteurs();
            }
        }
        verifierCompteurs(); // Check au chargement

        window.addEventListener("scroll", verifierCompteurs); // Check au scroll
    }

    /* 5. TABS PROGRAMMME : J1 / J2 / J3 */
    const tabs =
        document.querySelectorAll(".programme-tab");
    const days =
        document.querySelectorAll(".programme-day");

    if (tabs.length > 0) {

        tabs.forEach(tab => {
            tab.addEventListener("click", () => {

                // 1. On retire "active" de tous
                tabs.forEach(btn => {
                    btn.classList.remove("active");
                });

                days.forEach(day => {
                    day.classList.remove("active");
                });

                // 2. On ajoute "active" sur le buton cliqué
                tab.classList.add("active");

                // 3. On affiche le jour correspondant via data-jour="day1"
                const target = tab.dataset.jour;

                document.getElementById(target).classList.add("active")
            });

        });
    }

    /* 6. FILTRES INTERVENANTS */
    const filterButtons =
        document.querySelectorAll(".filter-btn");
    const speakerCards =
        document.querySelectorAll(".speaker-card");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            // 1. Bouton actif
            filterButtons.forEach(btn => {

                btn.classList.remove("active");
            });

            button.classList.add("active");

            // 2. Filtrage des cards
            const filter = button.dataset.filter; // all, tech, business...

            speakerCards.forEach(card => {

                if (filter === "all") {
                    card.style.display = "block";
                }

                else if (card.classList.contains(filter)) {
                    card.style.display = "block"; // On affiche

                } else {
                    card.style.display = "none"; // On cache
                }
            });
        });
    });

    /* 7. VALIDATION FORMULAIRE CONTACT */
    const form =
        document.querySelector(".contact-form");

    if (form) {

        const nom = document.getElementById("nom");

        const email = document.getElementById("email");

        const telephone = document.getElementById("telephone");

        const participation = document.getElementById("participation");

        const pays = document.getElementById("pays");

        const motivation = document.getElementById("motivation");


        form.addEventListener("submit", function (e) {

            e.preventDefault(); // Empeche l'envoi immédiat

            let valide = true;

            // Reset des erreurs
            document.querySelectorAll(".form-error").forEach(error => {
                error.textContent = ""
            });

            document.querySelectorAll(".input-error").forEach(input => {

                input.classList.remove("input-error");
            });

            document.querySelectorAll(".input-success").forEach(input => {

                input.classList.remove("input-success");
            });

            // Fonctions pour afficher erreur/succés
            function afficherErreur(champ, message) {

                valide = false;

                champ.classList.add("input-error");

                const erreur =

                    champ.parentElement.querySelector(".form-error");

                if (erreur) {
                    erreur.textContent = message;
                }
            }

            function afficherSucces(champ) {

                champ.classList.add("input-success");
            }

            // 1. Validation Nom
            if (nom.value.trim() === '') {

                afficherErreur(nom, "Veuillez saisir votre nom.");
            } else {
                afficherSucces(nom);
            }

            // 2. Validation Email
            const regexEmail =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!regexEmail.test(email.value.trim())) {

                afficherErreur(email, "Adresse email invalide.");
            } else {
                afficherSucces(email);
            }

            // 3. Validation Téléphone
            const chiffres =
                telephone.value.replace(/\D/g, "");

            if (chiffres.length < 8) {

                afficherErreur(telephone, "Numéro invalide.");
            } else {
                afficherSucces(telephone);
            }

            // 4. Validation select Participation
            if (participation.value === "") {

                afficherErreur(participation, "Choisissez un type.");
            } else {

                afficherSucces(participation);
            }

            // 5. Validation select Pays
            if (pays.value === "") {

                afficherErreur(pays, "Choisissez un pays.");
            } else {

                afficherSucces(pays);
            }

            // 6. Validation Motivation
            if (motivation.value.trim().length < 20) {

                afficherErreur(motivation, "Minimum 20 caractéres.");
            } else {

                afficherSucces(motivation);
            }

            // Si tout est ok
            if (valide) {

                alert("Votre inscription a été envoyé avec succès !");

                form.reset();

                document.querySelectorAll(".input-success").forEach(input => {

                    input.classList.remove("input-success")
                });
            }
        });
    };


    /* 8. ANNEE DYNAMIQUE FOOTER */
    const annee =
        document.getElementById("annee");

    if (annee) {

        const date = new Date();

        annee.textContent = date.getFullYear(); // 2026
    }

    /* 9. BOUTON RETOUR EN HAUT */
    const backToTop =
        document.getElementById("backToTop");

    if (backToTop) {

        // Affiche le bouton aprés 300px de scroll
        window.addEventListener("scroll", () => {

            if (window.scrollY > 300) {
                backToTop.classList.add("show");
            } else {
                backToTop.classList.remove("show");
            }
        });

        // Scroll fluide vers le haut au click
        backToTop.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    /* 10. NAVBAR QUI CHANGE AU SCROLL */
    const navbar =
        document.querySelector(".custom-navbar");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 80) {
            navbar.classList.add("scrolled"); // Fond plein
        } else {
            navbar.classList.remove("scrolled"); // Fond transparent
        }
    });
});