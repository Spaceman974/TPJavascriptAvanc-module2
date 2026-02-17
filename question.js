export class Question {
    enonce;
    reponses;
    reponseCorrecte;
    constructor(enonce, reponses, reponseCorrect) {
        this.enonce = enonce;
        this.reponses = reponses;
        this.reponseCorrecte = reponseCorrect
    }

    afficher(){
        //récupérer la div ou on va afficher le quiz
        let divQuiz = document.getElementById("quiz")
        let AfficheEnonce = document.createElement("h3").innerText = this.enonce;
        divQuiz.append(AfficheEnonce);

        //pour chaque réponse, on créer un bouton radio
        for (const option of this.reponses) {
            let label = document.createElement("label");
            label.htmlFor = option;
            label.innerText = option;
            let radio = document.createElement("input");
            radio.name="question"
            radio.value = option;
            radio.type="radio";
            radio.id = option;
            divQuiz.append(radio, label);
        }
    }
}