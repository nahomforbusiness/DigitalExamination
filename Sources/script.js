const test = [
    {
        ques: "what is the capital city of Ethiopia",
        choose: ["Adis Ababa", "Nirobi", "Ciro", "Mombassa"],
        ans: 1
    },
    {
        ques: "what is the capital city of Kenya",
        choose: ["London", "Kartum", "Nirobi", "Adis Ababa"],
        ans: 3
    },
    {
        ques: "what is the capital city of Egypt",
        choose: ["Sidama", "London", "Nirobi", "Ciro"],
        ans: 4
    }
]

const body = document.querySelector(".body")

let index = 0
if(localStorage.getItem("index") !== null){
    index = Number(localStorage.getItem("index"))
}
function saveIndex(){
    localStorage.setItem("index", index)
}

if(localStorage.getItem("tested") === null){
    testContainer()
}
else{
    body.innerHTML = `<div class="container-0"><div class="instr"><div class="instruction"><h1>Test Submitted</h1><button  onclick="window.location.href = 'Home.html'">Goto Home</button></div></div></div>`
}



function testContainer(){
    body.innerHTML = `<div class="container"><div class="block1"><div class="tools"><h2>Question <span>1</span></h2><label class="flag">Flag Question</label>
                    <label class="removeFlag">Remove Flag</label><label class="clear">Clear my choise</label></div><div class="time">--:--:--</div>
                    <div class="hider">Hide Timer</div></div><div class="block2"><div class="screen"></div><div class="controls">
                    <button>Previous</button><button>Next</button></div></div><div class="block3"><h2>Questions</h2><div class="questionNoBtns"></div></div></div>`
    const quesNoBtnsArea = document.querySelector(".questionNoBtns")
    for(let i = 0; i < test.length; i++){
        quesNoBtnsArea.insertAdjacentHTML("beforeend", `<button>${i + 1}</button>`)
    }
    setTest()
    saveTest()
    updateTest()
    tools()
}

function submittedContainer(){
    body.innerHTML = `<div class="container-0"><div class="instr"><div class="instruction"><h1>Finish Attempt</h1><div class="notfilled"></div><button>Back To Attempt</button>
                    <button>Submit</button></div></div></div>`
    document.querySelector(".notfilled").innerHTML = ''
    for(let i = 0; i < test.length; i++){
        if(localStorage.getItem("ansewr" + i) === null){
            document.querySelector(".notfilled").insertAdjacentHTML("beforeend", `<div class="unworked">Q${i+1}. Not Answered</div>`)
        }
    }

    const submitts = document.querySelectorAll(".instruction button")
    submitts[0].addEventListener("click", ()=>{
        index = index - 1
        saveIndex()
        window.location.href = "MATHEMATICS.html"
    })
    submitts[1].addEventListener("click", ()=>{
        scoreCount()
        localStorage.setItem("tested", "Tested")
        alert("SUBMITTED" + localStorage.getItem("score"))
        window.location.href = "MATHEMATICS.html"
    })
}

function setTest(){
    const screenDisplay = document.querySelector(".screen")
    const questionHTML = `<div class="question">${test[index].ques}</div>`
    const answerHTML = `
                        <div class="answer">
                            <label><input type="radio" name="ans"> A. ${test[index].choose[0]}</label>
                            <label><input type="radio" name="ans"> B. ${test[index].choose[1]}</label>
                            <label><input type="radio" name="ans"> C. ${test[index].choose[2]}</label>
                            <label><input type="radio" name="ans"> D. ${test[index].choose[3]}</label>
                        </div>`
    screenDisplay.innerHTML = questionHTML + answerHTML;
    let x = Number(index)
    document.querySelector(".tools span").innerHTML = x+1
}

function tools(){
    const flag =  document.querySelector(".flag")
    const removeFlag =  document.querySelector(".removeFlag")
    const queNoBtns = document.querySelectorAll(".questionNoBtns button")

    for(let k = 0; k < test.length + 1; k++){
        if(localStorage.getItem("flag"+k) !== null){
            queNoBtns[k].classList.add("flagged")
        } 
    }

    flag.addEventListener("click", ()=>{
        localStorage.setItem("flag"+index, "flagged")
        window.location.href = "MATHEMATICS.html"
    })

    removeFlag.addEventListener("click", ()=>{
        localStorage.removeItem("flag"+index)
        window.location.href = "MATHEMATICS.html"
    })
}

function saveTest(){
    const radios = document.querySelectorAll(".answer input")
    const queNoBtns = document.querySelectorAll(".questionNoBtns button")
    const cleaner = document.querySelector(".clear")

    if(localStorage.getItem("ansewr" + index) !== null){
        radios[localStorage.getItem("ansewr" + index)].checked = true;
    }
    for(let i = 0; i < 4; i++){
        radios[i].addEventListener("change", ()=>{
            localStorage.setItem("ansewr" + index, i)
        })
    }

    for(let j = 0; j < test.length; j++){
        if(localStorage.getItem("ansewr" + j) !== null){
            queNoBtns[j].classList.add("filled")
        }
        else{
            queNoBtns[j].classList.remove("filled")
        }
    }

    cleaner.addEventListener("click", ()=>{
        for(let j = 0; j < 4; j++){
            radios[j].checked = false
            localStorage.removeItem("ansewr" + index)
            window.location.href = "MATHEMATICS.html"
        }
        
    })
}

function updateTest(){
    const queNoBtns = document.querySelectorAll(".questionNoBtns button")
    const nexAndPre = document.querySelectorAll(".controls button")
    nexAndPre[0].addEventListener("click", ()=>{
        if(index===0){
            nexAndPre[0].disable = true;
        }
        else{
            nexAndPre[0].disable = false;
            index = index - 1
        }
        setTest()
        saveTest()
        saveIndex()
        finishBtn()
    })

    nexAndPre[1].addEventListener("click", ()=>{
        if(index===test.length){
            nexAndPre[1].disable = true;
        }
        else{
            nexAndPre[1].disable = false;
            index = index + 1
        }
        setTest()
        saveTest()
        saveIndex()
        finishBtn()
    })

    for(let i = 0; i < test.length; i++){
        queNoBtns[i].addEventListener("click", ()=>{
            index = i;
            setTest()
            saveTest()
            saveIndex()
            finishBtn()
        })
    }

    function finishBtn(){
        if(index === test.length - 1){
            nexAndPre[1].textContent = "Finish Attempt"
        }
        else{
            nexAndPre[1].textContent = "Next"
        }
    }
    submit()
    finishBtn()
    function submit(){
        nexAndPre[1].addEventListener("click", ()=>{
            if(index === test.length){
                submittedContainer()
            }
        })
    }
}

function scoreCount(){
    let score = 0

    for(let j = 0; j < test.length; j++){
        if(localStorage.getItem("ansewr" + j) === null){
            localStorage.setItem("ansewr" + j, "not")
        }
    }

    for(let i = 0; i < test.length; i++){
        if(Number(localStorage.getItem("ansewr" + i)) === test[i].ans - 1){
            score++
        }
    }
    localStorage.setItem("score", score)

}

timmer()

function timmer(){
    let hour = 2
    let min = 59
    let sec = 59
    if(localStorage.getItem("hour") !== null || localStorage.getItem("min") !== null ||localStorage.getItem("sec") !== null){
        hour = Number(localStorage.getItem("hour"))
        min = Number(localStorage.getItem("min"))
        sec = Number(localStorage.getItem("sec"))
    }
    const hider = document.querySelector(".hider")
    const time = document.querySelector(".time")
    const timeing = setInterval(()=>{ 
        sec --
        if(hour === 0 && min === 0 && sec === 0){
            scoreCount()
            localStorage.setItem("tested", "Tested")
            alert("SUBMITTED" + localStorage.getItem("score"))
            window.location.href = "MATHEMATICS.html"
        }
        if(sec < 0){
            sec = 59
            min --
        }
        if(min < 0){
            hour --
            min = 59
        }
        if(hour <0){
            hour = 0
        }
        localStorage.setItem("hour", hour)
        localStorage.setItem("min", min)
        localStorage.setItem("sec", sec)

        if(hider.innerHTML === "Hide Timer"){
            time.innerHTML = `${hour}:${min}:${sec}`
        }
        else{
            time.innerHTML = `--:--:--`
        }
    },1000)
    
}