// Load existing methods
function loadMethods() {
    let methods = JSON.parse(localStorage.getItem('payment_methods') || '[]');
    const container = document.getElementById('methods');
    container.innerHTML = '';
    methods.forEach((m, i) => {
        const div = document.createElement('div');
        div.className = 'method';
        div.innerHTML = `
            <h3>Método ${i+1}</h3>
            <label>Nome</label>
            <input id="name_${i}" value="${m.name || ''}">
            <label>Descrição</label>
            <textarea id="desc_${i}">${m.desc || ''}</textarea>
            <label>Link Pix / Página / QR</label>
            <input id="link_${i}" value="${m.link || ''}">
        `;
        container.appendChild(div);
    });
}

function addMethod() {
    let methods = JSON.parse(localStorage.getItem('payment_methods') || '[]');
    if (methods.length >= 3) {
        alert("Máximo de 3 formas de pagamento.");
        return;
    }
    methods.push({ name: '', desc: '', link: '' });
    localStorage.setItem('payment_methods', JSON.stringify(methods));
    loadMethods();
}

function saveMethods() {
    let methods = JSON.parse(localStorage.getItem('payment_methods') || '[]');
    methods = methods.map((m, i) => ({
        name: document.getElementById(`name_${i}`).value,
        desc: document.getElementById(`desc_${i}`).value,
        link: document.getElementById(`link_${i}`).value
    }));
    localStorage.setItem('payment_methods', JSON.stringify(methods));
    alert("Formas de pagamento salvas!");
}

window.onload = loadMethods;
