window.addEventListener("load", solve);

function solve(){
    function clearDataForm() {
        [name, gender, location].forEach(v => v.value = '');
        createBtn.disabled = true;
    }
    
    function clearPrepList() {
            preparingList.innerHTML = '';
            createBtn.disabled = false;
        }
    
    function addCharacter(data) {
        const li = document.createElement('li');
        li.classList.add('creating');
        const article = document.createElement('article');
        const h4 = document.createElement('h4');
        h4.textContent = data.name;
        const p1 = document.createElement('p');
        p1.textContent = data.location;
        const p2 = document.createElement('p');
        p2.textContent = data.gender;
        
        article.append(h4);
        article.append(p1);
        article.append(p2)
        li.append(article)
        characterList.append(li);
        
    }
    
    
    function prepareWizard(e) {
        const data = getDataFromForm();
        if (!Object.values(data).every(value => value.trim() !== '')) return;
        clearDataForm();
        
        const li = document.createElement('li');
        li.classList.add('creating');
        const article = document.createElement('article')
        const h4 = document.createElement('h4');
        h4.textContent = data.name;
        const p1 = document.createElement('p');
        p1.textContent = data.location;
        const p2 = document.createElement('p');
        p2.textContent = data.gender;
        
        const btn = document.createElement('button');
        btn.classList.add('action-btn');
        
        const editBtn = btn.cloneNode(true);
        editBtn.classList.add('edit');
        editBtn.textContent = 'Edit';
        editBtn.addEventListener('click', (e) => {
            name.value = data.name;
            gender.value = data.gender;
            location.value = data.location;
            clearPrepList()

            
        })
        

        const doneBtn = btn.cloneNode(true);
        doneBtn.addEventListener('click', (e) => {
            addCharacter(data);
            clearPrepList()
            
        })
        doneBtn.classList.add('done');
        doneBtn.textContent = 'Done';
        
        
        
        article.appendChild(h4);
        article.appendChild(p1);
        article.appendChild(p2);
        li.appendChild(article);
        preparingList.appendChild(li)
        li.appendChild(editBtn);
        li.appendChild(doneBtn)
        
    }
    
    
    
    function getDataFromForm() {
        return {
            name: name.value,
            gender: gender.value,
            location: location.value
        }
    }
    const name = document.getElementById('name');
    const gender = document.getElementById('gender');
    const location = document.getElementById('location');
    const preparingList = document.getElementById('preparing-list');
    const characterList = document.getElementById('character-list');
    const createBtn = document.getElementById('create-btn');
    createBtn.addEventListener('click', prepareWizard);
}
