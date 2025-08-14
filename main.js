document.getElementById('loginForm').addEventListener('submit', async (e) => {
    e.preventDefault();

    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    const res = await fetch('/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, senha })
    });

    if (res.ok) {
        const user = await res.json();
        localStorage.setItem('usuario', JSON.stringify(user));

        if (user.perfil === 'tecnico') {
            window.location.href = 'tecnico.html';
        } else {
            window.location.href = 'lider.html';
        }
    } else {
        document.getElementById('erro').innerText = 'Login inválido';
    }
});
