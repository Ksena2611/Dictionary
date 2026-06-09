let dictionary = JSON.parse(localStorage.getItem('myDict')) || { "apple": "яблуко", "book": "книга" };
let score = 0;
let currentWord = "";

function save() { localStorage.setItem('myDict', JSON.stringify(dictionary)); }

function toggleList() {
    const list = document.getElementById('word-list-box');
    list.style.display = (list.style.display === "none") ? "block" : "none";
}

function renderWordList() {
    const list = document.getElementById('word-list');
    list.innerHTML = "";
    Object.keys(dictionary).forEach(eng => {
        let li = document.createElement('li');
        li.innerHTML = `<span>${eng.toUpperCase()} - ${dictionary[eng]}</span> 
            <button class="del-btn" onclick="deleteWord('${eng}')">X</button>`;
        list.appendChild(li);
    });
}

function addWord() {
    let engInput = document.getElementById('eng');
    let ukrInput = document.getElementById('ukr');
    let eng = engInput.value.trim().toLowerCase();
    let ukr = ukrInput.value.trim();
    
    if(eng && ukr) {
        dictionary[eng] = ukr;
        save();
        renderWordList();
        engInput.value = "";
        ukrInput.value = "";
        generateTest();
    }
}

function deleteWord(word) {
    delete dictionary[word];
    save();
    renderWordList();
    generateTest();
}

function generateTest() {
    const keys = Object.keys(dictionary);
    const questionEl = document.getElementById('question');
    const container = document.getElementById('options-container');

    if (keys.length < 2) {
        questionEl.innerText = "Додайте більше слів!";
        container.innerHTML = "";
        return;
    }

    currentWord = keys[Math.floor(Math.random() * keys.length)];
    let correctTranslation = dictionary[currentWord];
    questionEl.innerText = `Як перекладається: ${currentWord.toUpperCase()}?`;

    container.innerHTML = "";
    let options = [correctTranslation];
    let otherValues = Object.values(dictionary).filter(v => v !== correctTranslation);
    
    while(options.length < 3 && otherValues.length > 0) {
        let val = otherValues.splice(Math.floor(Math.random() * otherValues.length), 1)[0];
        options.push(val);
    }
    options.sort(() => Math.random() - 0.5);

    options.forEach(opt => {
        let btn = document.createElement('button');
        btn.className = "option-btn";
        btn.innerText = opt;
        
        btn.onclick = (e) => {
            const allBtns = container.querySelectorAll('button');
            allBtns.forEach(b => b.disabled = true);

            if(opt === correctTranslation) {
                e.target.style.background = "#7CFC00"; // Зелений
                score++;
                document.getElementById('score-text').innerText = `Рахунок: ${score}`;
                setTimeout(generateTest, 600);
            } else {
                e.target.style.background = "#ff4d4d"; // Червоний
                e.target.style.textDecoration = "line-through"; // Закреслити
                setTimeout(() => {
                    e.target.style.background = "#00BFFF";
                    e.target.style.textDecoration = "none";
                    allBtns.forEach(b => b.disabled = false);
                }, 800);
            }
        };
        container.appendChild(btn);
    });
}

window.onload = () => {
    renderWordList();
    generateTest();
};