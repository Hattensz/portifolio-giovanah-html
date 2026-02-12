const username = 'hattensz';
const container = document.getElementById('github-projects');
let allRepos = []; 

async function fetchGitHubRepos() {
    try {
        const response = await fetch(`https://api.github.com/users/${username}/repos?type=all&sort=updated`);
        const repos = await response.json();
        
        allRepos = repos.filter(repo => repo.name.toLowerCase() !== username.toLowerCase());
        
        displayRepos(allRepos);
    } catch (error) {
        container.innerHTML = '<p>Erro ao carregar repositórios.</p>';
    }
}

function displayRepos(reposToDisplay) {
    container.innerHTML = ''; 

    reposToDisplay.forEach(repo => {
        const isPython = repo.language === 'Python';
        const hasLiveSite = repo.homepage && !repo.homepage.includes('github.com');
        
        const isOwner = repo.owner.login.toLowerCase() === username.toLowerCase();

        const card = document.createElement('div');
        card.className = 'project-card';

        const previewHTML = hasLiveSite ? 
            `<iframe src="${repo.homepage}" sandbox="allow-scripts allow-same-origin" loading="lazy"></iframe>` :
            `<div class="terminal-body">
                <code class="code-line"><span>$</span> view ${repo.name}${isPython ? '.py' : ''}</code>
                <code class="code-line-output">> Role: ${isOwner ? 'Owner' : 'Contributor'}</code>
                <code class="code-line-output">> Language: ${repo.language || 'Multiple'}</code>
            </div>`;

        card.innerHTML = `
            <div class="card-preview">
                <div class="window-controls">
                    <span class="dot red"></span>
                    <span class="dot yellow"></span>
                    <span class="dot green"></span>
                    <small class="window-title">${hasLiveSite ? 'Browser' : 'Terminal'}</small>
                </div>
                <div class="preview-content">${previewHTML}</div>
            </div>
            <div class="card-info">
                <h3>${repo.name}</h3>
                <p>${repo.description || "Projeto de desenvolvimento técnico."}</p>
                <div class="tags">
                    <span>${repo.language || 'Code'}</span>
                    ${!isOwner ? '<span class="colab-tag">Colab</span>' : ''}
                </div>
                <a href="${repo.html_url}" target="_blank" class="btn-repo">Ver Repositório</a>
            </div>
        `;
        container.appendChild(card);
    });

    if(window.aplicarAnimacao) window.aplicarAnimacao();
}

// Funções de Filtro
function filtrar(linguagem) {
    if (linguagem === 'all') {
        displayRepos(allRepos);
    } else if (linguagem === 'Web') {
        const webRepos = allRepos.filter(repo => 
            ['JavaScript', 'HTML', 'CSS', 'TypeScript'].includes(repo.language)
        );
        displayRepos(webRepos);
    } else {
        const filtered = allRepos.filter(repo => repo.language === linguagem);
        displayRepos(filtered);
    }
    
    document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
}

fetchGitHubRepos();