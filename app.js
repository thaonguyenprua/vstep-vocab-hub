let words=[];

fetch('vocabulary.json')
.then(res=>res.json())
.then(data=>{
    words=data;
    loadVocabulary();
    loadQuiz();
});

function loadVocabulary(){

    let html="";

    words.forEach(item=>{

        html+=`

        <div class="card">

            <div class="word">
                ${item.word}
            </div>

            <p>
                Level: ${item.level}
            </p>

            <p>
                IPA: ${item.ipa}
            </p>

            <p>
                Nghĩa: ${item.meaning}
            </p>

            <p>
                Collocation: ${item.collocation}
            </p>

            <p>
                Synonym: ${item.synonym}
            </p>

            <p>
                Ví dụ: ${item.example}
            </p>

        </div>

        `;
    });

    document.getElementById("cards").innerHTML=html;
}

function loadQuiz(){

    let html="";

    words.forEach((w,index)=>{

        html+=`

        <div class="quiz-box">

            <p>
            Từ nào có nghĩa:
            <b>${w.meaning}</b>
            ?
            </p>

            <input id="q${index}">

        </div>

        `;
    });

    document.getElementById("quiz").innerHTML=html;
}

function checkAnswers(){

    let score=0;

    let feedback="";

    words.forEach((w,index)=>{

        const answer=
        document.getElementById(`q${index}`)
        .value
        .trim()
        .toLowerCase();

        if(answer===w.word.toLowerCase()){

            score++;

            feedback+=`

            <div class="feedback correct">

            ✅ Chính xác:
            ${w.word}

            </div>

            `;

        }else{

            feedback+=`

            <div class="feedback wrong">

            ❌ Sai

            <br>

            Đáp án:
            ${w.word}

            <br>

            Nghĩa:
            ${w.meaning}

            <br>

            Ví dụ:
            ${w.example}

            </div>

            `;
        }

    });

    let percent=
    Math.round(score/words.length*100);

    document.getElementById("progress").innerHTML=
    `Tiến độ: ${percent}%`;

    document.getElementById("result").innerHTML=

    `
    <h2>
    Điểm:
    ${score}/${words.length}
    </h2>

    ${feedback}
    `;
}