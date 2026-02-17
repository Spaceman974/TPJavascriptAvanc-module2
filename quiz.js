import {Question} from "./question.js";

export class Quiz{
    questions;
    score;
    index;
    constructor(questions = [], score = 0, index = 0) {
        this.questions = questions;
        this.score = score;
        this.index = index;


    }

    displayQuestion(Question){
        Question.afficher();
    }

    //afficher la question suivante
    displaySuite(){
        this.index++;//incrémente l'index
        //nettoyer la partie HTML
        let divQuiz = document.getElementById("quiz")
        divQuiz.innerHTML = "";

        //Si index < listeQuestion.lentgh -> afficher question suivante, sinon gg c gagné
        if (this.index<this.questions.length){
        this.displayQuestion(this.questions[this.index]);
        } else {
            alert("Quiz terminé, votre score est de :" + this.score)
        }
    }

    addQuestion(Question){
        this.questions.push(Question);
    }


    collectAnswer(){
        //récupérer la value du btn radio sélectionné.
    const answer = document.querySelector('input[name="question"]:checked').value;

    //récupérer la bonne réponse
        const questionActuelle = this.questions[this.index];
        const bonneReponse = questionActuelle.reponses[questionActuelle.reponseCorrecte];

        //si la value du btn correspond à la bonne réponse
    if(answer === bonneReponse){
        alert("Bonne réponse!");
        this.score++;
        this.displayResult();
        this.displaySuite()
    } else {
        alert("Mauvaise réponse!");
        this.displaySuite();
    }
    }

    //affichage du score
    displayResult(){
        let point = document.getElementById("score");
        point.innerText = this.score + " / " + this.questions.length;
    }

}