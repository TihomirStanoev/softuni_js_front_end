function createRow(student) {
    const tr = document.createElement('tr');
    
    for (const row of student) {
        const td = document.createElement('td');
        td.textContent = row;
        tr.appendChild(td);
    }
    return tr
}


async function loadStudents() {
    const response = await fetch(url);
    const data = await response.json()
    tableBody.replaceChildren();
    for (const s of Object.values(data)) {
        const tr = createRow([s.firstName, s.lastName, s.facultyNumber, s.grade]);
        tableBody.appendChild(tr)
    }
}


async function addStudent(studentData) {
    const options = {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(studentData),
    }
    await fetch(url, options);
}



document.addEventListener('DOMContentLoaded', loadStudents);
const url = 'http://localhost:3030/jsonstore/collections/students';
const table = document.getElementById('results');
const tableBody = table.querySelector('tbody');

const isNonEmptyString = v => typeof v === 'string' && v.trim().length > 0;
const dataValidator = {
    firstName: isNonEmptyString,
    lastName: isNonEmptyString,
    facultyNumber: v => isNonEmptyString(v) && /^\d+$/.test(v.trim()),
    grade: v => isNonEmptyString(v) && !Number.isNaN(Number(v)),
};


const form = document.getElementById('form');

form.addEventListener('submit', async e => {
    e.preventDefault();
    
    const data = Object.fromEntries(new FormData(form));
    const isValid = Object.entries(dataValidator)
        .every(([field, validate]) => validate(data[field]));
    if (!isValid) return;
    await addStudent(data);
    await loadStudents();
})

