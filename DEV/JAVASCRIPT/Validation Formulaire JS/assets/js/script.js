// Initialise l'étape active à 1 au chargement de la page (modifiable avec "let").
let currentStep = 1;
// Sélectionne l'élément <form> ayant l'identifiant "simpleForm" dans le DOM.
const form = document.querySelector("#simpleForm");
// Sélectionne le champ de saisie du mot de passe (#password).
const passwordField = document.querySelector("#password");
// Sélectionne le champ de saisie de l'adresse e-mail (#email).
const emailField = document.querySelector("#email");
// Sélectionne la case à cocher des conditions générales d'utilisation (#cgu).
const checkBoxCGU = document.querySelector("#cgu");

// Déclare une fonction pour afficher un message d'erreur sur un champ donné.
function addError(fieldId, message) {
	// Récupère l'élément du DOM correspondant à l'identifiant passé en argument.
	const field = document.querySelector(`#${fieldId}`);
	// Ajoute la classe CSS "is-invalid" pour styliser le champ en erreur.
	field.classList.add("is-invalid");
	// Sélectionne le conteneur dédié au message d'erreur du champ (#err-<id>).
	const textErr = document.querySelector(`#err-${fieldId}`);
	// Injecte le texte du message d'erreur dans cet élément.
	textErr.textContent = message;
}

// Déclare une fonction pour supprimer l'affichage d'erreur d'un champ.
function clearError(fieldId) {
	// Récupère l'élément du DOM correspondant à l'identifiant passé en argument.
	const field = document.querySelector(`#${fieldId}`);
	// Retire la classe CSS "is-invalid" pour revenir à l'apparence normale.
	field.classList.remove("is-invalid");
	// Sélectionne le conteneur du message d'erreur associé au champ.
	const textErr = document.querySelector(`#err-${fieldId}`);
	// Vide le texte du message d'erreur.
	textErr.textContent = "";
}

// Déclare la fonction centrale qui valide les champs selon le numéro d'étape.
function validateStep(step) {
	// Vérifie si l'on valide l'étape 1.
	if (step === 1) {
		// Définit l'expression régulière vérifiant un format d'adresse e-mail standard.
		const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
		// Lit la valeur actuelle saisie dans le champ e-mail.
		const emailValue = emailField.value;
		// Lit la valeur actuelle saisie dans le champ mot de passe.
		const passwordValue = passwordField.value;

		// Teste si l'e-mail correspond à la regex (retourne un tableau ou null).
		const emailValid = emailValue.match(regex);
		// Vérifie que le mot de passe comporte au moins 6 caractères.
		const passwordValid = passwordValue.length >= 6;
		// Si l'e-mail n'est pas valide...
		if (!emailValid) {
			// ...affiche le message d'erreur sous le champ e-mail.
			addError("email", "Email invalide");
			// Sinon (e-mail valide)...
		} else {
			// ...efface l'éventuelle erreur sur le champ e-mail.
			clearError("email");
		}
		// Si le mot de passe est trop court...
		if (!passwordValid) {
			// ...affiche le message d'erreur sous le champ mot de passe.
			addError(
				"password",
				"Le mot de passe doit contenir au moins 6 caractères",
			);
			// Sinon (mot de passe valide)...
		} else {
			// ...efface l'éventuelle erreur sur le champ mot de passe.
			clearError("password");
		}
		// Si les deux champs de l'étape 1 sont valides...
		if (emailValid && passwordValid) {
			// ...retourne true pour autoriser la suite.
			return true;
			// Sinon...
		} else {
			// ...retourne false pour bloquer la navigation.
			return false;
		}
		// Sinon, vérifie si l'on valide l'étape 2.
	} else if (step === 2) {
		// Si la case CGU n'est pas cochée...
		if (!checkBoxCGU.checked) {
			// ...affiche un message d'erreur sous la case CGU.
			addError("cgu", "Vous devez accepté les CGU");
			// Retourne false car la validation a échoué.
			return false;
			// Sinon (case cochée)...
		} else {
			// ...efface l'erreur sur les CGU.
			clearError("cgu");
			// Retourne true pour valider l'étape 2.
			return true;
		}
	}
}

// Déclare une fonction pour activer l'étape cible dans l'interface.
function goToStep(step) {
	// Récupère tous les indicateurs d'étape (.step-item) sous forme de NodeList.
	const listStepper = document.querySelectorAll(".step-item");
	// Parcourt chaque indicateur d'étape.
	listStepper.forEach((stepper) => {
		// Compare le numéro d'étape stocké dans data-step avec l'étape cible.
		if (Number(stepper.dataset.step) === step) {
			// Active visuellement l'indicateur correspondant à l'étape courante.
			stepper.classList.add("active");
			// Pour les autres indicateurs...
		} else {
			// ...retire la classe "active".
			stepper.classList.remove("active");
		}
	});

	// Récupère tous les panneaux de contenu d'étape (.step-panel).
	const listStepPanel = document.querySelectorAll(".step-panel");
	// Parcourt chaque panneau d'étape.
	listStepPanel.forEach((panel) => {
		// Compare le numéro d'étape du panneau avec l'étape cible.
		if (Number(panel.dataset.step) === step) {
			// Affiche le panneau correspondant à l'étape active.
			panel.classList.add("active");
			// Pour les autres panneaux...
		} else {
			// ...masque le panneau.
			panel.classList.remove("active");
		}
	});
}

// Déclare une fonction pour avancer d'une étape.
function nextStep(step) {
	// Affiche l'interface de l'étape suivante (step + 1).
	goToStep(step + 1);
	// Met à jour la variable d'état currentStep en l'incrémentant de 1.
	currentStep += 1;
}

// Déclare une fonction pour reculer d'une étape.
function prevStep(step) {
	// Affiche l'interface de l'étape précédente (step - 1).
	goToStep(step - 1);
	// Met à jour la variable d'état currentStep en la décrémentant de 1.
	currentStep -= 1;
}

// Sélectionne le bouton permettant de passer à l'étape suivante.
const nextButton = document.querySelector(".next-button");
// Sélectionne le bouton permettant de revenir à l'étape précédente.
const prevButton = document.querySelector(".prev-button");
// Écoute le clic sur le bouton "Suivant".
nextButton.addEventListener("click", () => {
	// Valide l'étape courante avant de changer d'étape.
	if (validateStep(currentStep)) {
		// Sélectionne l'indicateur correspondant à l'étape qui vient d'être validée.
		const stepper = document.querySelector(
			`.step-item[data-step='${currentStep}']`,
		);
		// Marque l'étape comme terminée ("done").
		stepper.classList.add("done");

		// Passe à l'étape suivante.
		nextStep(currentStep);

		// Sélectionne la zone de récapitulatif (.summary-box).
		const summary = document.querySelector(".summary-box");
		// Insère le HTML affichant l'e-mail et le mot de passe saisis.
		summary.innerHTML = `<p>Email: ${emailField.value}</p>
        <p>Password: ${passwordField.value}</p>`;
	}
});
// Écoute le clic sur le bouton "Précédent" et revient à l'étape antérieure.
prevButton.addEventListener("click", () => prevStep(currentStep));

// Écoute chaque frappe ou modification dans le champ e-mail.
emailField.addEventListener("input", (event) => {
	// Relance la validation de l'étape courante en temps réel.
	validateStep(currentStep);
});
// Écoute chaque frappe ou modification dans le champ mot de passe.
passwordField.addEventListener("input", (event) => {
	// Relance la validation de l'étape courante en temps réel.
	validateStep(currentStep);
});
// Écoute la soumission du formulaire (#simpleForm).
form.addEventListener("submit", (event) => {
	// Empêche le rechargement natif de la page lors de la soumission.
	event.preventDefault();
	// Récupère l'élément d'erreur serveur (#serverError).
	const serverError = document.getElementById("serverError");
	// Masque l'éventuel message d'erreur serveur précédent.
	serverError.classList.add("hidden");

	// Récupère l'écran de confirmation (#successScreen).
	const success = document.querySelector("#successScreen");
	// Bascule la classe "hidden" sur l'écran de succès.
	success.classList.toggle("hidden");
	// Exécute la validation de l'étape courante (étape 2).
	validateStep(currentStep);
});
