// حط النصف الأول هون
const keyPart1 = "gsk_7ATF6gWvaNZCfswfSqNxWGdy";
// حط النصف الثاني هون
const keyPart2 = "b3FYkibCKLjnX0ZDYnY9j5EMy5jR";

// الكود رح يدمجهم ويشيل أي مسافات بالغلط (trim)
const apiKey = (keyPart1 + keyPart2).trim();

const chatBox = document.getElementById("chatBox");
const chatInput = document.getElementById("chatInput");
const sendButton = document.getElementById("sendButton");

function addMessage(text, sender) {
    const msgDiv = document.createElement("div");
    msgDiv.classList.add("message", sender === "user" ? "user-message" : "bot-message");
    msgDiv.innerText = text;
    chatBox.appendChild(msgDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
}

async function getAIResponse(userInput) {
    try {
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: "llama3-8b-8192", // رجعناه للنموذج الأسرع والمضمون
                messages: [
                    { role: "system", content: "أنتِ يارا، فتاة ذكية وعفوية. ردي قصير وطبيعي وبسيط." },
                    { role: "user", content: userInput }
                ]
            })
        });

        // هون الإضافة السحرية: إذا صار خطأ 400 رح يطبع لك السبب الدقيق
        if (!response.ok) {
            const errorDetails = await response.json();
            console.error("تفاصيل الخطأ من سيرفر Groq بالضبط:", errorDetails);
            return "يارا زعلانة من السيرفر 🌸 (افتح الـ Console شوف الخطأ الأحمر الجديد)";
        }

        const data = await response.json();
        return data.choices[0].message.content;
        
    } catch (error) {
        console.error("مشكلة عامة بالاتصال:", error);
        return "مشكلة بالاتصال.. تأكدي من الإنترنت.";
    }
}

const handleSend = async () => {
    const text = chatInput.value.trim();
    if (!text) return;

    addMessage(text, "user");
    chatInput.value = "";
    
    addMessage("جاري التفكير... 🎀", "bot");
    const messages = document.querySelectorAll(".bot-message");
    const lastBotMsg = messages[messages.length - 1];

    const reply = await getAIResponse(text);
    lastBotMsg.innerText = reply;
};

sendButton.onclick = handleSend;
chatInput.onkeydown = (event) => {
    if (event.key === "Enter") handleSend();
};