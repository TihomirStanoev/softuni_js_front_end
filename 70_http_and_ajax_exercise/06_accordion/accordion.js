const urls = {
    articlesList: 'http://localhost:3030/jsonstore/advanced/articles/list',
    articleDetail: 'http://localhost:3030/jsonstore/advanced/articles/details/',
};

async function solution() {
    const main = document.getElementById('main');

    try {
        const articles = await fetchJson(urls.articlesList);
        main.replaceChildren();

        for (const article of Object.values(articles)) {
            main.appendChild(createAccordion(article));
        }
    } catch (error) {
        console.error(error.message);
    }
}

async function fetchJson(url) {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
    }

    return response.json();
}

function createElement(tag, className = '', text = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
}

function createAccordion(article) {
    const accordionDiv = createElement('div', 'accordion');
    const headDiv = createElement('div', 'head');
    const titleSpan = createElement('span', '', article.title);
    const toggleBtn = createElement('button', 'button', 'More');
    toggleBtn.id = article._id;

    const extraDiv = createElement('div', 'extra');
    const contentP = createElement('p');

    headDiv.append(titleSpan, toggleBtn);
    extraDiv.appendChild(contentP);
    accordionDiv.append(headDiv, extraDiv);

    toggleBtn.addEventListener('click', async () => {
        const isMore = toggleBtn.textContent === 'More';

        if (!isMore) {
            extraDiv.style.display = 'none';
            toggleBtn.textContent = 'More';
            return;
        }

        try {
            if (!contentP.textContent) {
                const details = await fetchJson(`${urls.articleDetail}${article._id}`);
                contentP.textContent = details.content;
            }

            extraDiv.style.display = 'block';
            toggleBtn.textContent = 'Less';
        } catch (error) {
            console.error(error.message);
        }
    });

    return accordionDiv;
}

document.addEventListener('DOMContentLoaded', solution);