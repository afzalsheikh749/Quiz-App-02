   const quesArray = [
        { num: 1, question: "JavaScript mein variable declare karne ke liye kaunsa keyword use hota hai?", Option: { a: "var", b: "int", c: "string", d: "float" }, answer: "var" },
        { num: 2, question: "JavaScript ka kaunsa data type nahi hai?", Option: { a: "Number", b: "Boolean", c: "Float", d: "String" }, answer: "Float" },
        { num: 3, question: "JavaScript code ko HTML mein add karne ke liye kaunsa tag use hota hai?", Option: { a: "js", b: "javascript", c: "script", d: "code" }, answer: "script" },
        { num: 4, question: "JavaScript mein array index kis se start hota hai?", Option: { a: "1", b: "0", c: "-1", d: "2" }, answer: "0" },
        { num: 5, question: "JavaScript mein function ka correct syntax kaunsa hai?", Option: { a: "function myFunc() {}", b: "def myFunc() {}", c: "func myFunc() {}", d: "create myFunc() {}" }, answer: "function myFunc() {}" },
        { num: 6, question: "JavaScript mein === operator ka kya kaam hai?", Option: { a: "Value compare karta hai", b: "Type compare karta hai", c: "Value aur type dono compare karta hai", d: "Assignment karta hai" }, answer: "Value aur type dono compare karta hai" },
        { num: 7, question: "JavaScript mein object kaise banaya jata hai?", Option: { a: "var obj = {}", b: "var obj = []", c: "var obj = ()", d: "var obj = <>" }, answer: "var obj = {}" },
        { num: 8, question: "JavaScript mein kaunsa loop nahi hota?", Option: { a: "for", b: "while", c: "foreach", d: "do-while" }, answer: "foreach" },
        { num: 9, question: "JavaScript mein null ka matlab kya hota hai?", Option: { a: "Undefined value", b: "Empty string", c: "No value", d: "Zero" }, answer: "No value" },
        { num: 10, question: "JavaScript mein console.log() ka use kya hai?", Option: { a: "Data store karna", b: "Output print karna", c: "HTML create karna", d: "Function call karna" }, answer: "Output print karna" }
    ];

    // DOM elements
    const formSection = document.getElementById('formSection');
    const startScreen = document.getElementById('startScreen');
    const quizBody = document.getElementById('quizBody');
    const resultSection = document.getElementById('resultSection');

    const inpName = document.getElementById('inp_name');
    const inpEmail = document.getElementById('inp_email');
    const inpRoll = document.getElementById('inp_roll');
    const inpInst = document.getElementById('inp_inst');

    const paraName = document.getElementById('para-name');
    const paraEmail = document.getElementById('para-email');
    const paraRoll = document.getElementById('para-roll');

    const quesElement = document.getElementById('ques');
    const optionItems = document.getElementById('opt').children;
    const nextBtn = document.getElementById('nextQuestionBtn');
    const numbSpan = document.querySelector('.numb');
    const totalQSpan = document.querySelector('.ttlq');

    // result elements
    const resNameSpan = document.getElementById('res-name');
    const resEmailSpan = document.getElementById('res-email');
    const resRollSpan = document.getElementById('res-roll');
    const resInstSpan = document.getElementById('res-inst');
    const totalTtlSpan = document.getElementById('ttl');
    const correctSpan = document.getElementById('ra');
    const wrongSpan = document.getElementById('wa');
    const percentSpan = document.getElementById('perc');
    const defineMsgSpan = document.getElementById('defineMsg');
    const circleProgressDiv = document.getElementById('circleProgress');
    const progressPercentSpan = document.getElementById('progressPercent');

    // State variables
    let currentIndex = 0;
    let correctCount = 0;
    let wrongCount = 0;
    let isLocked = false;
    const totalQuestions = quesArray.length;

    // Helper: show specific section
    function setActiveSection(section) {
        formSection.style.display = 'none';
        startScreen.style.display = 'none';
        quizBody.style.display = 'none';
        resultSection.style.display = 'none';
        section.style.display = 'flex';
    }

    // Validate form and move to start screen
    function handleSubmit() {
        const nameVal = inpName.value.trim();
        const emailVal = inpEmail.value.trim();
        const rollVal = inpRoll.value.trim();
        const instVal = inpInst.value.trim();

        if (!nameVal || !emailVal || !rollVal || !instVal) {
            alert("Please fill all the fields to continue");
            return;
        }
        if (!emailVal.includes('@') || !emailVal.includes('.')) {
            alert("Please enter a valid email address");
            return;
        }

        // populate start screen
        paraName.innerText = nameVal;
        paraEmail.innerText = emailVal;
        paraRoll.innerText = rollVal;

        setActiveSection(startScreen);
    }

    // Reset quiz stats and load first question
    function beginQuiz() {
        currentIndex = 0;
        correctCount = 0;
        wrongCount = 0;
        isLocked = false;
        loadCurrentQuestion();
        setActiveSection(quizBody);
    }

    // Load current question based on index
    function loadCurrentQuestion() {
        if (currentIndex >= totalQuestions) {
            showResultScreen();
            return;
        }
        const qData = quesArray[currentIndex];
        quesElement.innerText = qData.question;
        
        const optionValues = [qData.Option.a, qData.Option.b, qData.Option.c, qData.Option.d];
        for (let i = 0; i < optionItems.length; i++) {
            optionItems[i].innerHTML = optionValues[i];
            optionItems[i].classList.remove('correctAns', 'wrongAns', 'disableli');
            optionItems[i].style.pointerEvents = 'auto';
            optionItems[i].onclick = () => selectOptionHandler(optionItems[i]);
        }
        
        numbSpan.innerText = currentIndex + 1;
        totalQSpan.innerText = totalQuestions;
        nextBtn.style.display = 'none';
        isLocked = false;
    }
    
    // When user selects an answer
    function selectOptionHandler(selectedLi) {
        if (isLocked) return;
        
        const currentQ = quesArray[currentIndex];
        const selectedAnswer = selectedLi.innerHTML;
        const isAnswerCorrect = (selectedAnswer === currentQ.answer);
        
        if (isAnswerCorrect) {
            selectedLi.classList.add('correctAns');
            correctCount++;
        } else {
            selectedLi.classList.add('wrongAns');
            wrongCount++;
            // highlight correct option for feedback
            for (let i = 0; i < optionItems.length; i++) {
                if (optionItems[i].innerHTML === currentQ.answer) {
                    optionItems[i].classList.add('correctAns');
                }
            }
        }
        
        // Disable further clicks on all options
        for (let i = 0; i < optionItems.length; i++) {
            optionItems[i].classList.add('disableli');
            optionItems[i].style.pointerEvents = 'none';
        }
        
        isLocked = true;
        nextBtn.style.display = 'block';
    }
    
    // Move to next question or finish
    function goToNext() {
        if (!isLocked) {
            alert("Please select an answer before proceeding");
            return;
        }
        currentIndex++;
        if (currentIndex < totalQuestions) {
            loadCurrentQuestion();
        } else {
            showResultScreen();
        }
    }
    
    // Show final result with circular progress
    function showResultScreen() {
        // retrieve latest student details
        const studentName = inpName.value.trim();
        const studentEmail = inpEmail.value.trim();
        const studentRoll = inpRoll.value.trim();
        const studentInst = inpInst.value.trim();
        
        resNameSpan.innerText = studentName;
        resEmailSpan.innerText = studentEmail;
        resRollSpan.innerText = studentRoll;
        resInstSpan.innerText = studentInst;
        
        totalTtlSpan.innerText = totalQuestions;
        correctSpan.innerText = correctCount;
        wrongSpan.innerText = wrongCount;
        
        let percentage = Math.round((correctCount / totalQuestions) * 100);
        percentSpan.innerText = percentage + "%";
        
        if (percentage < 60) {
            defineMsgSpan.innerHTML = "Keep practicing! You didn't reach the passing mark. Try again!";
            defineMsgSpan.classList.add("fail-para");
            defineMsgSpan.classList.remove("pass-para");
        } else {
            defineMsgSpan.innerHTML = "Excellent work! You passed the quiz!";
            defineMsgSpan.classList.add("pass-para");
            defineMsgSpan.classList.remove("fail-para");
        }
        
        // Animate circular progress
        let startPercent = 0;
        const targetPercent = percentage;
        if (circleProgressDiv) {
            circleProgressDiv.style.background = `conic-gradient(#4caf50 0deg, #1e293b 0deg)`;
        }
        
        const interval = setInterval(() => {
            if (startPercent >= targetPercent) {
                clearInterval(interval);
                return;
            }
            startPercent++;
            progressPercentSpan.innerText = startPercent + "%";
            const angle = startPercent * 3.6;
            circleProgressDiv.style.background = `conic-gradient(#4caf50 ${angle}deg, #1e293b ${angle}deg)`;
        }, 20);
        
        // final sync
        setTimeout(() => {
            progressPercentSpan.innerText = targetPercent + "%";
            const finalAngle = targetPercent * 3.6;
            circleProgressDiv.style.background = `conic-gradient(#4caf50 ${finalAngle}deg, #1e293b ${finalAngle}deg)`;
        }, 20 * targetPercent + 60);
        
        setActiveSection(resultSection);
    }
    
    // Complete restart: reset everything to initial form
    function fullRestart() {
        // reset input fields
        inpName.value = '';
        inpEmail.value = '';
        inpRoll.value = '';
        inpInst.value = '';
        
        // reset quiz state
        currentIndex = 0;
        correctCount = 0;
        wrongCount = 0;
        isLocked = false;
        
        // reset visual elements for next attempts
        if (circleProgressDiv) {
            circleProgressDiv.style.background = `conic-gradient(#4caf50 0deg, #1e293b 0deg)`;
        }
        if (progressPercentSpan) progressPercentSpan.innerText = "0%";
        
        for (let i = 0; i < optionItems.length; i++) {
            optionItems[i].classList.remove('correctAns', 'wrongAns', 'disableli');
            optionItems[i].style.pointerEvents = 'auto';
        }
        nextBtn.style.display = 'none';
        
        setActiveSection(formSection);
    }
    
    // ---- Event binding ----
    document.getElementById('submitBtn').addEventListener('click', handleSubmit);
    document.getElementById('beginQuizBtn').addEventListener('click', beginQuiz);
    nextBtn.addEventListener('click', goToNext);
    document.getElementById('restartQuizBtn').addEventListener('click', fullRestart);
    
    // Initialize: show form, set total questions
    setActiveSection(formSection);
    totalQSpan.innerText = totalQuestions;
    numbSpan.innerText = "1";