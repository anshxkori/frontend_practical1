// DOM cache
const $ = {
    btn: document.getElementById('fetchBtn'),
    loading: document.getElementById('loading'),
    error: document.getElementById('error'),
    users: document.getElementById('usersContainer')
};

// Compact fetch function
async function fetchUsers() {
    try {
        $.loading.style.display = 'block';
        $.error.style.display = 'none';
        $.btn.disabled = true;
        $.btn.textContent = 'Loading...';

        const res = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        
        const users = await res.json();
        render(users.slice(0, 12));
        
    } catch (e) {
        $.error.textContent = `${e.message}`;
        $.error.style.display = 'block';
    } finally {
        $.loading.style.display = 'none';
        $.btn.disabled = false;
        $.btn.textContent = '🔄 Fetch Users';
    }
}

// Compact render
function render(users) {
    $.users.innerHTML = users.map(user => `
        <div class="user-card">
            <img src="https://via.placeholder.com/70/667eea/ffffff?text=${user.name[0].toUpperCase()}"
                 alt="${user.name}" class="user-avatar">
            <div class="user-name">${user.name}</div>
            <div class="user-email">${user.email}</div>
            <div class="user-info">
                 ${user.address.city}<br>
                 ${user.company.name}
            </div>
        </div>
    `).join('');
}

// Event listeners
$.btn.onclick = fetchUsers;