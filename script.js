// 10 Questions (Données)
const questions = [
    {
        question: "Quel est le style de souffle de Tanjiro au début ?",
        options: ["Foudre", "Eau", "Flamme", "Vent"],
        reponse: 1
    },

    {
        question: "Qui est la sœur de Tanjiro ?",
        options: ["Shinobu", "Mitsuri", "Nezuko", "Kanae"],
        reponse: 2
    },

    {
        question: "Quel est le point faible commun de presque tous les démons ?",
        options: ["Le cœur", "Le soleil", "L'eau bénite", "L'argent"],
        reponse: 1
    },

    {
        question: "Qui est le maître de Tanjiro pour le souffle de l'eau ?",
        options: ["Urokodaki", "Giyu", "Rengoku", "Muzan"],
        reponse: 0
    },
    {
        question: "De quelle couleur devient le sabre de Tanjiro ?",
        options: ["Bleu", "Jaune", "Noir", "Rouge"],
        reponse: 2
    },
    {
        question: "Quel est le nom du démon originel ?",
        options: ["Akaza", "Doma", "Muzan", "Enmu"],
        reponse: 2
    },
    {
        question: "Quel sens est particulièrement développé chez Tanjiro ?",
        options: ["L'ouïe", "La vue", "L'odorat", "Le toucher"],
        reponse: 2
    },
    {
        question: "Comment s'appelle le compagnon de Tanjiro qui porte un masque de sanglier ?",
        options: ["Zenitsu", "Inosuke", "Genya", "Murata"],
        reponse: 1
    },
    {
        question: "Quel est le grade le plus élevé chez les pourfendeurs ?",
        options: ["Pilier", "Mizunoto", "Kinoe", "Tsuguko"],
        reponse: 0
    },
    {
        question: "Quelle fleur est utilisée pour repousser les démons ?",
        options: ["Lys", "Rose", "Glycine", "Tournesol"],
        reponse: 2
    }
];

// 2. Variables d'état (Logique)
let score = 0;
let questionActuelle = 0;

// 3. Sélecteurs (Vérifie que ces ID correspondent à ton nouveau HTML)
const questionElement = document.getElementById('question');
const optionsButtons = document.querySelectorAll('.option-btn');
const scoreElement = document.getElementById('score');
const progressBar = document.getElementById('progress');

// 4. Fonction pour afficher la question
function chargerQuestion() {
    const q = questions[questionActuelle];
    questionElement.innerText = q.question;
    
    optionsButtons.forEach((btn, index) => {
        btn.innerText = q.options[index];
        btn.style.backgroundColor = "#0f3460"; // On remet la couleur de base
        btn.disabled = false; // On réactive les boutons
    });

    // La barre de progression s'adapte maintenant sur 10 questions
    let progression = (questionActuelle / questions.length) * 100;
    progressBar.style.width = progression + "%";
}

// 5. Gestion des clics
optionsButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        const bonneReponse = questions[questionActuelle].reponse;

        // Désactiver les boutons pour éviter le multi-clic
        optionsButtons.forEach(b => b.disabled = true);

        if (index === bonneReponse) {
            score++;
            scoreElement.innerText = score;
            btn.style.backgroundColor = "#27ae60"; // Vert succès
        } else {
            btn.style.backgroundColor = "#e74c3c"; // Rouge erreur
        }

        setTimeout(() => {
            questionActuelle++;
            if (questionActuelle < questions.length) {
                chargerQuestion();
            } else {
                // Fin du jeu
                progressBar.style.width = "100%";
                questionElement.innerText = "Félicitations ! Sélection terminée.";
                document.querySelector('.options-container').innerHTML = `<h3>Ton score final : ${score} / ${questions.length}</h3>`;
            }
        }, 1000);
    });
});

chargerQuestion();
