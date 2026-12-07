function attachEvents() {
    const btnViewPost = document.getElementById('btnViewPost');
    const btnLoadPosts = document.getElementById('btnLoadPosts');

    btnLoadPosts.addEventListener('click', loadPosts);
    btnViewPost.addEventListener('click', loadData);
}

const urls = {
    posts: 'http://localhost:3030/jsonstore/blog/posts',
    comments: 'http://localhost:3030/jsonstore/blog/comments'
}
const postsSelect = document.getElementById('posts');
const postBody = document.getElementById('post-body');
const postTitle = document.getElementById('post-title');
const postComments = document.getElementById('post-comments');



async function getData(url) {
    const response = await fetch(url);
    if (!response.ok) {
    throw new Error(`HTTP error: ${response.status} ${response.statusText}`);
        }
    return await response.json();
}

// <ul id="post-comments"></ul>
function loadComments(comments, postId) {
    postComments.replaceChildren();

    for (const comment of Object.values(comments)) {
        if (postId === comment.postId) {
            const li = document.createElement('li');
            li.textContent = comment.text;
            postComments.appendChild(li);

        }
    }
}

async function loadData() {
    const postId = postsSelect.value;
    const comments = await getData(urls.comments);
    const posts = await getData(urls.posts);

    postTitle.textContent = `${posts[postId].title}`;
    postBody.textContent = `${posts[postId].body}`;
    loadComments(comments, postId);


}

async function loadPosts() {
    postsSelect.innerHTML = '';
    try {
        const posts = await getData(urls.posts);
        for (const [i, data] of Object.entries(posts)) {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = data.title;
            postsSelect.appendChild(option);
            }

    } catch (err) {
        console.error(err.message);
    }
}

attachEvents();
