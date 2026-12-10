async function lockedProfile() {
    const main = document.getElementById('main');
    const template = main.querySelector('.profile');
    main.replaceChildren();

    try {
        const data = await loadProfiles();
        const cards = createCards(data, template);
        cards.forEach(c => main.appendChild(c));
    } catch (error) {
        console.error(error.message);
    }
}

function createCards(profiles, template) {
    const fields = {
        'user1Username': 'username',
        'user1Email': 'email',
        'user1Age': 'age',
    };

    const cards = [];
    let index = 1;

    for (const profile of Object.values(profiles)) {
        const card = template.cloneNode(true);

        card.querySelectorAll('input[name="user1Locked"]')
            .forEach(radio => {
                radio.name = `user${index}Locked`;
            });

        for (const [inputName, field] of Object.entries(fields)) {
            const input = card.querySelector(`input[name="${inputName}"]`);
            input.name = inputName.replace('1', index);
            input.value = profile[field];
        }

        const hiddenDiv = card.querySelector('div.user1Username');
        hiddenDiv.className = `user${index}Username`;
        hiddenDiv.style.display = 'none';

        const btn = card.querySelector('button');
        btn.addEventListener('click', () => {
            const isUnlocked = card.querySelector('input[value="unlock"]').checked;
            if (!isUnlocked) return;

            const isHidden = hiddenDiv.style.display === 'none';
            hiddenDiv.style.display = isHidden ? 'block' : 'none';
            btn.textContent = isHidden ? 'Hide it' : 'Show more';
        });

        cards.push(card);
        index++;
    }

    return cards;
}

async function loadProfiles() {
    const response = await fetch('http://localhost:3030/jsonstore/advanced/profiles');
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
    }
    return response.json();
}

