const flashcards =
document.getElementById("flashcards");

const quizContainer =
document.getElementById("quiz-container");

function renderFlashcards(){

vocabulary.forEach((item,index)=>{

flashcards.innerHTML += `

<div class="card" onclick="toggleCard(${index})">

<div id="front-${index}">

<div class="word">
${item.word}
</div>

<p>${item.ipa}</p>

<p>Click để xem nghĩa</p>

</div>

<div id="back-${index}" class="hidden">

<p><strong>Nghĩa:</strong> ${item.meaning}</p>

<p><strong>Synonym:</strong> ${item.synonym}</p>

<p><strong>Collocation:</strong> ${item.collocation}</p>

<p><strong>Example:</strong> ${item.example}</p>

</div>

</div>

`;

});

}

function toggleCard(id){

document
.getElementById(`front-${id}`)
.classList
.toggle("hidden");

document
.getElementById(`back-${id}`)
.classList
.toggle("hidden");

}

function renderQuiz(){

vocabulary.forEach((item,index)=>{

quizContainer.innerHTML += `

<div class="quiz-item">

<p>

Từ nào có nghĩa:

<b>${item.meaning}</b>

?

</p>

<input id="q${index}">

</div>

`;

});

}

function checkQuiz(){

let score=0;

let output="";

vocabulary.forEach((item,index)=>{

const answer =
document
.getElementById(`q${index}`)
.value
.trim()
.toLowerCase();

if(answer===item.word.toLowerCase()){

score++;

output += `
<p class="correct">
✅ ${item.word}
</p>
`;

}else{

output += `
<p class="wrong">

❌ Sai

<br>

Đáp án:
${item.word}

<br>

Ví dụ:
${item.example}

</p>
`;

}

});

let percent =
Math.round(
(score/vocabulary.length)*100
);

document
.getElementById("progress-bar")
.style.width =
percent+"%";

document
.getElementById("progress-text")
.innerHTML =
`Tiến độ: ${percent}%`;

document
.getElementById("result")
.innerHTML =

`
<h2>
Điểm: ${score}/${vocabulary.length}
</h2>

${output}
`;

}

renderFlashcards();
renderQuiz();