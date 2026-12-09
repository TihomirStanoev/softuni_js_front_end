function attachEvents() {
    document.getElementById('btnLoad').addEventListener('click', getPhones);
    document.getElementById('btnCreate').addEventListener('click', createPhone);
}

const urls = {
    phonebook: 'http://localhost:3030/jsonstore/phonebook'
}
const phonebookUl = document.getElementById('phonebook');
const personField = document.getElementById('person');
const phoneField = document.getElementById('phone');


function getPersonAndPhone() {
    const person = personField.value.trim();
    const phone = phoneField.value.trim();
    [personField, phoneField].forEach(v => v.value = '');
    return {person, phone};
}

async function createPhone() {
    const personInfo = getPersonAndPhone();

    if (!Object.values(personInfo).every(value => value.trim() !== "")) return;

    const data = JSON.stringify(personInfo);
    if (!data) return;
    const options = {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: data
    }

    const response = await fetch(urls.phonebook, options);
    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }

    return await getPhones();
}

async function deletePhone(e) {
    const currentPersonUrl = urls.phonebook + '/' + e.target.id;
    const option = { method: 'DELETE' }

    const response = await fetch(currentPersonUrl, option);
    if (!response.ok) {
         throw new Error(`Delete failed: ${response.status}`);
        }
    return await getPhones();
}


function loadPhones(phonebook) {
    phonebookUl.replaceChildren();

    for (const p of Object.values(phonebook)) {
        const li = document.createElement('li');
        li.textContent = `${p.person}: ${p.phone}`;
        const deleteButton = document.createElement('button');
        deleteButton.id = p._id;
        deleteButton.textContent = 'Delete';
        deleteButton.addEventListener('click', deletePhone);
        li.appendChild(deleteButton);
        phonebookUl.appendChild(li);
    }

}

async function getPhones() {
    const response = await fetch(urls.phonebook);
    const data = await response.json();
    loadPhones(data);
}


attachEvents();
