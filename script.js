const quetion = [
{
        question: "What is the full meanig of HTML",
        Answer: [
            {text: "A) Hyper text language", correct: false},
            {text: "B) Hyper text markup language", correct: true},
            {text: "C) Hyper transform text", correct: false},
            {text: "D) Hyper Transfer Markup Language", correct: false}

        ]
},
{
        question: "In MS Word, which wrap is used to place a picture into middle of text?",
        Answer: [
            {text: "A) inline with text", correct: false},
            {text: "B) in-font of text", correct: false},
            {text: "C) square", correct: true},
            {text: "D) behind text", correct: false}

        ]
},
{
    
    question: "In Power Point, which method is used to insert a online 3d model ?",
        Answer: [
            {text: "A) insert --> 3d model --> stoke 3d model's ", correct: true},
            {text: "B) Isert --> picture ", correct: false},
            {text: "C) Insert --> shap's --> 3d model", correct: false},
            {text: "D) Design --> background-color", correct: false}

        ]
},
{
    
      question: "In MS Exel, the 'save as' button is used to____. ",
        Answer: [
            {text: "A) Save a in 'This pc' ", correct: false},
            {text: "B) Change a file name and save", correct: false},
            {text: "C) Chnage a file type and save", correct: false},
            {text: "D) All of the above", correct: true}

        ]
},
{
    
    question: "if, your browser dosen't responsing what do you do?",
        Answer: [
            {text: "A) Shutdown pc", correct: false},
            {text: "B) Go to Task Manager --> slelect browser --> End Task", correct: true},
            {text: "C) Wait and try again", correct: false},
            {text: "D) nothng", correct: false}

        ]
},
{
    
    question: "In js, which method is used to print a text in console?",
        Answer: [
            {text: "A) document.write('text')", correct: false},
            {text: "B) console.log(text)", correct: false},
            {text: "C) console.log('text')", correct: true},
            {text: "D) console.write(text)", correct: false}

        ]
    },
    {
    
    question: "In MS Exel, what is the formula of addition of A1 and A2?",
        Answer: [
            {text: "A) =A1%A2", correct: false},
            {text: "B) =A1-A2", correct: false},
            {text: "C) =A1+A2", correct: true},
            {text: "D) =A1/A2", correct: false}
        ]
    },
    {
    
    question: "In MS Word, which method is used to find & replace a text?",
        Answer: [
            {text: "A) Ctrl + F", correct: false},
            {text: "B) Alt + H", correct: false},
            {text: "C) Win + D", correct: false},
            {text: "D) Ctrl + H", correct: true}
        
        ]
    },
    {
    
    question: "In Css, which method is used to add 10px padding?",
        Answer: [
            {text: "A) padding:10px;", correct: true},
            {text: "B) padding = '10px';", correct: false},
            {text: "C) padd:10px;", correct: false},
            {text: "D) padding:5px;", correct: false}
        
        ]
    },
    {
    
    question: "In Js, which method is used to add class in a element?",
        Answer: [
            {text: "A) style.class.add", correct: false},
            {text: "B) classlist.add", correct: false},
            {text: "C) class.add", correct: false},
            {text: "D) class.remove", correct: true}
        
        ]
    }
];
const app = document.querySelector('.app');
const int = document.querySelector('input');
const btn = document.querySelector('#btn');
const que = document.querySelector('#question');
const ansBtn = document.querySelector('#ans-btn');
const res = document.querySelector('.replay');
const nextBtn = document.querySelector('#next');
let cqi = 0;
let score = 0;
let userName = '';

// Fixed event listener
btn.addEventListener('click', (e) => {
    app.style.display = 'block';
    e.preventDefault();
    userName = int.value; 
    console.log(userName);
});

const start = () => {
    cqi = 0;
    score = 0;
    nextBtn.innerHTML = 'Next';
    sq();
};
   
const sq = () => {
    reset();
    let currentQuestion = quetion[cqi];
    let questionNo = cqi + 1;
    que.innerHTML = questionNo + ". " + currentQuestion.question;
    currentQuestion.Answer.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;  
        button.classList.add("btn");
        ansBtn.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', sl);  
    });
}

function reset(){
    nextBtn.style.display = 'none';
    while(ansBtn.firstChild){
        ansBtn.removeChild(ansBtn.firstChild);
    }
}

function sl(e){
    const slBtn = e.target;
    const iscorrect = slBtn.dataset.correct === 'true';
    if(iscorrect){
        slBtn.style.backgroundColor = "rgb(55, 252, 88)";
        score++; 
    }
    else{
        slBtn.style.backgroundColor = "rgb(255, 80, 57)";
    }
    nextBtn.style.display = 'block';
    Array.from(ansBtn.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.style.backgroundColor = 'rgb(55, 252, 88)';
        }
        button.disabled = true;
    });
}

function ss(){
    reset(); 
    que.innerHTML = `congratulation ${userName} ! you score is ${score} out of ${quetion.length} ❗ `;
    nextBtn.innerHTML = "Retake Quiz";
    nextBtn.style.display = 'block';
}

function hnBtn() {
    cqi++;
    if(cqi < quetion.length){
        sq();
    }else{
        ss();
    }
}

nextBtn.addEventListener('click',() => {
    if(cqi < quetion.length){
        hnBtn();
    }else{
        start();
    }
});

start();