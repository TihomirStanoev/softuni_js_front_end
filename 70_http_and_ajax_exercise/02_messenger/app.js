function attachEvents() {
    document.getElementById('submit').addEventListener('click', sendMessage);
    document.getElementById('refresh').addEventListener('click', refreshMessages);
    
}


const authorInput = document.querySelector('#controls input[name="author"]');
const contentInput = document.querySelector('#controls input[name="content"]');
const messagesArea = document.getElementById('messages');
const messengerUrl = 'http://localhost:3030/jsonstore/messenger';




function getMessage() {
    const authorName = authorInput.value.trim();
    const contentMsg = contentInput.value.trim();
    
    if (authorName.length > 0 && contentMsg.length > 0) {
        return {
            author: authorName,
            content: contentMsg
        } 
    }
}

function clearInputs() {
    [authorInput, contentInput].forEach(i => i.value = '');
}


async function sendMessage(e) {
    const messageObj = getMessage();
    
    if (!messageObj) return;
    const options = {
                method: 'POST',
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(messageObj)
            }
                 
            
    try {
        const response = await fetch(
            messengerUrl,
            options
        );
        
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        clearInputs();
    } catch (err) {
        console.error(err.message);
    }
}


function fillMessagesArea(messages) {
     messagesArea.value = Object.values(messages)
         .map(m => `${m.author}: ${m.content}`)
         .join('\n');
}


async function refreshMessages(e) {

    try {
        const response = await fetch(messengerUrl);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        const data = await response.json();
        fillMessagesArea(data);
    } catch (err) {
        console.error(err.message);
    }
}



attachEvents();