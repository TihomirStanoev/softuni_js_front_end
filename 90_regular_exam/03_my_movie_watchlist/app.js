async function getMovies() {
    const response = await fetch(moviesUrl);

    if (!response.ok) {
        throw new Error(`${response.statusText}`);
    }
    if (response.status === 204) return {};
    return await response.json();
}


async function loadMovies() {
    moviesList.innerHTML = ''
    const movies = await getMovies();
    for (const m of Object.values(movies)) {
        createMovie(m);
    }
    if (addBtn.disabled) {
        clearInputs();
        toggleButtons(false);
    }
}

// <div className="movie">
//     <div className="content">
//         <p>Inception</p>
//         <p>Christopher Nolan</p>
//         <p>2010</p>
//     </div>
//     <div className="buttons-container">
//         <button className="change-btn">Edit</button>
//         <button className="delete-btn">Remove</button>
//     </div>
// </div>
function createMovie(data) {
    const div = document.createElement('div');
    const btn = document.createElement('button');
    
    const divMovie = div.cloneNode(true);
    divMovie.classList.add('movie');
    
    const divContent = div.cloneNode(true);
    divContent.classList.add('content')
    for (const n of ['title', 'director', 'year']) {
        const p = document.createElement('p');
        p.textContent = data[n];
        divContent.appendChild(p);
    }
    divMovie.appendChild(divContent);
    
    const divButtonsContainer = div.cloneNode(true);
    divButtonsContainer.classList.add('buttons-container');
    
    const changeBtn = btn.cloneNode(true);
    changeBtn.classList.add('change-btn');
    changeBtn.textContent = 'Change';
    changeBtn.addEventListener('click', () => {
        divMovie.remove();
        fillForm(data);
        editMovieId = data._id;
        toggleButtons(true);
    })
    
    const delBtn = btn.cloneNode(true);
    delBtn.classList.add('delete-btn');
    delBtn.textContent = 'Delete';
    delBtn.addEventListener('click', async (e) => {
        await fetch(`${moviesUrl}/${data._id}`, {method: 'DELETE'});
        await loadMovies();
    })
    
    divButtonsContainer.appendChild(changeBtn);
    divButtonsContainer.appendChild(delBtn);

    divMovie.appendChild(divButtonsContainer)
    moviesList.appendChild(divMovie)
}



async function postMovie(data) {
    const options = {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    }
    const response = await fetch(moviesUrl, options);
    if (!response.ok) {
        throw new Error(`${response.status}`)
    }
    return response.json();
}



async function putMovie(id, data) {
    const options = {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({...data, _id: id})
    }
    const response = await fetch(`${moviesUrl}/${id}`, options);
    if (!response.ok) {
        throw new Error(`${response.status}`)
    }
    return response.json();
}



async function editMovie() {
    const data = getDataFromForm();
    if (!Object.values(data).every(value => value.trim() !== '')) return;
    await putMovie(editMovieId, data);
    await loadMovies();
    clearInputs()
    toggleButtons(false);
}



async function saveMovie() {
    const data = getDataFromForm();
    if (!Object.values(data).every(value => value.trim() !== '')) return;
    const request = postMovie(data);
    clearInputs()
    await request;
    await loadMovies();
}



function clearInputs() {
    [formTitle, formDirector, formYear].forEach(v => v.value ='');
}

function fillForm(data) {
    formTitle.value = data.title;
    formDirector.value = data.director;
    formYear.value = data.year;
}

function toggleButtons(isEdit) {
    addBtn.disabled = isEdit;
    editBtn.disabled = !isEdit;
}

function getDataFromForm() {
    return {title: formTitle.value, director: formDirector.value, year: formYear.value}
}



const moviesUrl = 'http://localhost:3030/jsonstore/movies'
const moviesList = document.getElementById('movie-list');

const formTitle = document.getElementById('title');
const formDirector = document.getElementById('director');
const formYear = document.getElementById('year');

const addBtn = document.getElementById('add-movie');
const editBtn = document.getElementById('edit-movie');
let editMovieId = null;

document.getElementById('load-movies').addEventListener('click', loadMovies)
addBtn.addEventListener('click', saveMovie)
editBtn.addEventListener('click', editMovie)
