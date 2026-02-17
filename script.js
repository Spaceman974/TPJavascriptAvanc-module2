import {Question} from "./question.js";
import {Quiz} from "./quiz.js";
//
let quiz = new Quiz()
let q1 = new Question("ca va ?", ['oui', 'non', 'je ne sais pas'], 2)
let q2 = new Question("Pain au chocolat ou chocolatine ?", ['Pain au chocolat', 'chocolatine', 'je ne sais pas'], 0)
let q3 = new Question("Pourquoi ? ", ['ppprrrrt !', 'parce que', 'ça dépend'], 1)
let q4 = new Question("Quelle est la capitale de la France ?", ["Paris", "Lyon", "Marseille", "Toulouse"], 0);
let q5 = new Question("Combien y a-t-il de continents sur Terre ?", ["5", "6", "7"], 2);
let q6 = new Question("Quel est le plus grand océan du monde ?", ["Océan Atlantique", "Océan Indien", "Océan Pacifique"], 2);
let q7 = new Question("Qui a écrit 'Les Misérables' ?", ["Victor Hugo", "Émile Zola", "Molière", "Albert Camus"], 0);
let q8 = new Question("Quelle est la formule chimique de l'eau ?", ["CO2", "H2O", "O2"], 1);
let q9 = new Question("Quel langage est principalement utilisé pour le développement web côté client ?", ["Python", "Java", "JavaScript", "C#"], 2);
let q10 = new Question("Combien de côtés a un hexagone ?", ["5", "6", "8"], 1);
let q11 = new Question("Quelle planète est surnommée la planète rouge ?", ["Vénus", "Mars", "Jupiter"], 1);
let q12 = new Question("Dans quel pays se trouve la Grande Muraille ?", ["Japon", "Chine", "Corée du Sud"], 1);
let q13 = new Question("Quel est le résultat de 9 x 8 ?", ["72", "81", "64"], 0);


quiz.addQuestion(q1)
quiz.addQuestion(q2)
quiz.addQuestion(q3)
quiz.addQuestion(q4)
quiz.addQuestion(q5)
quiz.addQuestion(q6)
quiz.addQuestion(q7)
quiz.addQuestion(q8)
quiz.addQuestion(q9)
quiz.addQuestion(q10)
quiz.addQuestion(q11)
quiz.addQuestion(q12)
quiz.addQuestion(q13)

quiz.displayQuestion(q1)


document.getElementById('submit').addEventListener('click', function () {
    quiz.collectAnswer()
})