// API base URL - 需要根据实际部署情况进行修改
const API_BASE_URL = 'http://localhost:8090';

// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");
const logoutButton = document.getElementById("logout-btn");
const backToHomeButton = document.getElementById("back-to-home-btn");

// Check if user is logged in
document.addEventListener("DOMContentLoaded", async function() {
    const token = localStorage.getItem("token");
    if (!token) {
        // 如果没有token，重定向到登录页面
        window.location.href = "login.html";
    }
    
    // 验证token有效性
    const isValid = await verifyToken(token);
    if (!isValid) {
        // token无效，清除本地存储并重定向到登录页面
        localStorage.removeItem("token");
        localStorage.removeItem("username");
        window.location.href = "login.html";
    }
});

// JWT Token验证函数
async function verifyToken(token) {
    try {
        const response = await fetch(`${API_BASE_URL}/api/auth/verify`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        return response.ok;
    } catch (error) {
        console.error('Token验证错误:', error);
        return false;
    }
}

// 获取题目数据
async function fetchQuestions() {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_BASE_URL}/api/questions`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error('获取题目失败');
        }
        
        const data = await response.json();
        // 假设后端返回的数据结构为 { code: 1, data: [...] }
        if (data.code === 1) {
            // 转换后端数据格式为前端所需格式
            return data.data.map(question => ({
                id: question.id,
                question: question.questionText || question.question,
                answers: [
                    { text: question.optionA || question.optiona, correct: (question.answer || '').toUpperCase() === 'A' },
                    { text: question.optionB || question.optionb, correct: (question.answer || '').toUpperCase() === 'B' },
                    { text: question.optionC || question.optionc, correct: (question.answer || '').toUpperCase() === 'C' },
                    { text: question.optionD || question.optiond, correct: (question.answer || '').toUpperCase() === 'D' }
                ]
            }));
        } else {
            throw new Error(data.message || '获取题目失败');
        }
    } catch (error) {
        console.error('获取题目错误:', error);
        // 出错时返回默认题目
        return getDefaultQuestions();
    }
}

// 默认题目（当无法从后端获取时使用）
function getDefaultQuestions() {
    return [
        {
            id: 1,
            question: "法国的首都是哪里?",
            answers: [
                { text: "伦敦", correct: false },
                { text: "柏林", correct: false },
                { text: "巴黎", correct: true },
                { text: "马德里", correct: false },
            ],
        },
        {
            question: "哪颗行星被称为红色星球?",
            answers: [
                { text: "金星", correct: false },
                { text: "火星", correct: true },
                { text: "木星", correct: false },
                { text: "土星", correct: false },
            ],
        },
        {
            question: "地球上最大的海洋是什么?",
            answers: [
                { text: "大西洋", correct: false },
                { text: "印度洋", correct: false },
                { text: "北冰洋", correct: false },
                { text: "太平洋", correct: true },
            ],
        },
        {
            question: "以下哪项不是编程语言?",
            answers: [
                { text: "Java", correct: false },
                { text: "Python", correct: false },
                { text: "香蕉", correct: true },
                { text: "JavaScript", correct: false },
            ],
        },
        {
            question: "黄金的化学符号是什么?",
            answers: [
                { text: "Go", correct: false },
                { text: "Gd", correct: false },
                { text: "Au", correct: true },
                { text: "Ag", correct: false },
            ],
        },
    ];
}

// 发送答题结果
async function submitQuizResult(score, total) {
    try {
        const token = localStorage.getItem("token");
        const username = localStorage.getItem("username");
        
        // 显示提交状态
        const submitStatus = document.createElement("p");
        submitStatus.id = "submit-status";
        submitStatus.textContent = "正在提交结果...";
        submitStatus.style.color = "#666";
        submitStatus.style.marginTop = "10px";
        resultMessage.parentNode.insertBefore(submitStatus, resultMessage.nextSibling);
        
        const response = await fetch(`${API_BASE_URL}/api/quiz/result`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: username,
                score: score,
                total: total,
                percentage: Math.round((score / total) * 100),
                timestamp: new Date().toISOString()
            })
        });
        
        if (!response.ok) {
            throw new Error('提交结果失败');
        }
        
        const data = await response.json();
        
        // 更新提交状态
        if (data.code === 1) {
            submitStatus.textContent = "结果提交成功！";
            submitStatus.style.color = "#28a745"; // 绿色
            
            // 如果后端返回了额外的信息，比如排名等，可以显示出来
            if (data.data && data.data.rankInfo) {
                const rankInfo = document.createElement("p");
                rankInfo.textContent = `您的排名：${data.data.rankInfo.currentRank} / ${data.data.rankInfo.totalParticipants}`;
                rankInfo.style.fontSize = "1.1rem";
                rankInfo.style.marginTop = "5px";
                submitStatus.parentNode.insertBefore(rankInfo, submitStatus.nextSibling);
            }
        } else {
            submitStatus.textContent = "结果提交失败：" + (data.message || "未知错误");
            submitStatus.style.color = "#dc3545"; // 红色
        }
        
        return data;
    } catch (error) {
        console.error('提交结果错误:', error);
        
        // 显示错误信息
        let submitStatus = document.getElementById("submit-status");
        if (!submitStatus) {
            submitStatus = document.createElement("p");
            submitStatus.id = "submit-status";
            submitStatus.style.color = "#dc3545";
            submitStatus.style.marginTop = "10px";
            resultMessage.parentNode.insertBefore(submitStatus, resultMessage.nextSibling);
        }
        submitStatus.textContent = "提交结果时发生错误，请稍后重试";
        
        return null;
    }
}

// 获取用户历史成绩（可选功能）
async function fetchUserHistory() {
    try {
        const token = localStorage.getItem("token");
        const response = await fetch(`${API_BASE_URL}/api/quiz/history`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        
        if (!response.ok) {
            throw new Error('获取历史成绩失败');
        }
        
        const data = await response.json();
        if (data.code === 1) {
            return data.data || [];
        }
        return [];
    } catch (error) {
        console.error('获取历史成绩错误:', error);
        return [];
    }
}

// 显示历史成绩趋势（可选功能）
function displayHistoryTrend(historyData) {
    if (historyData.length < 2) return; // 至少需要2个数据点才能显示趋势
    
    const trendContainer = document.createElement("div");
    trendContainer.className = "history-trend";
    trendContainer.innerHTML = `
        <h3>您的成绩趋势</h3>
        <div class="trend-chart">
            ${historyData.slice(-5).map((record, index) => `
                <div class="trend-item">
                    <div class="trend-bar" style="height: ${record.percentage}%"></div>
                    <div class="trend-label">${record.percentage}%</div>
                </div>
            `).join('')}
        </div>
    `;
    
    // 插入到结果信息后面
    const resultInfo = document.querySelector(".result-info");
    resultInfo.parentNode.insertBefore(trendContainer, resultInfo.nextSibling);
}

let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

// event listeners
startButton.addEventListener("click", startQuiz);
logoutButton.addEventListener("click", logout);
backToHomeButton.addEventListener("click", backToHome);

async function startQuiz() {
    // 显示加载状态
    startButton.disabled = true;
    startButton.textContent = "加载题目中...";
    
    try {
        // 获取题目数据
        quizQuestions = await fetchQuestions();
        
        // reset vars
        currentQuestionIndex = 0;
        score = 0;
        scoreSpan.textContent = 0;
        
        totalQuestionsSpan.textContent = quizQuestions.length;
        maxScoreSpan.textContent = quizQuestions.length;

        startScreen.classList.remove("active");
        quizScreen.classList.add("active");
        
        showQuestion();
    } catch (error) {
        console.error('开始测验错误:', error);
        alert('无法加载题目，请稍后重试');
        startButton.disabled = false;
        startButton.textContent = "开始测验";
    }
}

function showQuestion() {
    // reset state
    answersDisabled = false;
    const currentQuestion = quizQuestions[currentQuestionIndex];
    currentQuestionSpan.textContent = currentQuestionIndex + 1;
    
    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";
    questionText.textContent = currentQuestion.question;
    answersContainer.innerHTML = "";

    currentQuestion.answers.forEach((answer) => {
        // 只显示非空选项
        if (answer.text) {
            const button = document.createElement("button");
            button.textContent = answer.text;
            button.classList.add("answer-btn");

            // what is dataset? it's a property of the button element that allows you to store custom data
            button.dataset.correct = answer.correct;
            button.addEventListener("click", selectAnswer);
            answersContainer.appendChild(button);
        }
    });
}


function selectAnswer(event) {
    // optimization check
    if (answersDisabled) return;
    answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";
    // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
    Array.from(answersContainer.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        } else if (button === selectedButton) {
            button.classList.add("incorrect");
        }
    });

    if (isCorrect) {
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;
        // check if there are more questions or if the quiz is over
        if (currentQuestionIndex < quizQuestions.length) {
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}



async function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    const percentage = (score / quizQuestions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = "完美！你真是个天才！";
    } else if (percentage >= 80) {
        resultMessage.textContent = "干得好，你的表现很出色！";
    } else if (percentage >= 60) {
        resultMessage.textContent = "不错，你及格了！";
    } else if (percentage >= 40) {
        resultMessage.textContent = "还需努力，继续加油！";
    } else {
        resultMessage.textContent = "不太理想，建议再复习一下相关内容";
    }
    
    // 提交答题结果到后端
    await submitQuizResult(score, quizQuestions.length);
    
    // 可选：获取并显示用户历史成绩趋势
    /*
    const historyData = await fetchUserHistory();
    displayHistoryTrend(historyData);
    */
}

restartButton.addEventListener("click", restartQuiz);

function restartQuiz() {
    // 清除历史趋势图表（如果存在）
    const trendContainer = document.querySelector(".history-trend");
    if (trendContainer) {
        trendContainer.remove();
    }
    
    // 移除提交状态信息
    const submitStatus = document.getElementById("submit-status");
    if (submitStatus) {
        submitStatus.remove();
    }
    
    resultScreen.classList.remove("active");
    startQuiz();
}

function logout() {
    // 清除本地存储的认证信息
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    // 重定向到登录页面
    window.location.href = "login.html";
}

function backToHome() {
    // 清除历史趋势图表（如果存在）
    const trendContainer = document.querySelector(".history-trend");
    if (trendContainer) {
        trendContainer.remove();
    }
    
    // 移除提交状态信息
    const submitStatus = document.getElementById("submit-status");
    if (submitStatus) {
        submitStatus.remove();
    }
    
    resultScreen.classList.remove("active");
    startScreen.classList.add("active");
}