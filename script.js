// Função para carregar os contatos do localStorage
function loadContacts() {
    const contacts = JSON.parse(localStorage.getItem('contacts')) || [];
    return contacts;
}

// Função para salvar os contatos no localStorage
function saveContacts(contacts) {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

// Função para atualizar a tabela de contatos
function updateTable(contacts) {
    const tbody = document.querySelector('#contacts-table tbody');
    tbody.innerHTML = ''; // Limpa a tabela antes de atualizar
    contacts.forEach(contact => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${contact.name}</td>
            <td>${contact.email}</td>
            <td>${contact.phone}</td>
            <td>
                <button onclick="editContact(${contact.id})">Editar</button>
                <button onclick="deleteContact(${contact.id})">Excluir</button>
            </td>
        `;
        tbody.appendChild(row);
    });
    document.getElementById('total-count').textContent = contacts.length;
}

// Função para adicionar um novo contato
function addContact() {
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;

    if (name && email && phone) {
        const contacts = loadContacts();
        const newContact = {
            id: Date.now(), // Gera um id único baseado no timestamp
            name,
            email,
            phone
        };
        contacts.push(newContact);
        saveContacts(contacts);
        clearFields();
        updateTable(contacts);
    } else {
        alert('Preencha todos os campos!');
    }
}

// Função para editar um contato
function editContact(id) {
    const contacts = loadContacts();
    const contact = contacts.find(c => c.id === id);
    if (contact) {
        document.getElementById('name').value = contact.name;
        document.getElementById('email').value = contact.email;
        document.getElementById('phone').value = contact.phone;
        deleteContact(id); // Apaga o contato original antes de editar
    }
}

// Função para excluir um contato
function deleteContact(id) {
    let contacts = loadContacts();
    contacts = contacts.filter(c => c.id !== id);
    saveContacts(contacts);
    updateTable(contacts);
}

// Função para filtrar os contatos
function filterContacts() {
    const filter = document.getElementById('filter').value.toLowerCase();
    const contacts = loadContacts();
    const filteredContacts = contacts.filter(contact => contact.name.toLowerCase().includes(filter));
    updateTable(filteredContacts);
}

// Função para limpar os campos do formulário
function clearFields() {
    document.getElementById('name').value = '';
    document.getElementById('email').value = '';
    document.getElementById('phone').value = '';
}

// Carrega os contatos e atualiza a tabela ao carregar a página
document.addEventListener('DOMContentLoaded', () => {
    const contacts = loadContacts();
    updateTable(contacts);
});