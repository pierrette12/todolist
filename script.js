// ==========================================
// 1. SÉLECTION DES ÉLÉMENTS DU DOM
// ==========================================
const taskInput = document.getElementById('taskInput');
const addbtn = document.getElementById('addbtn');
const tasklist = document.getElementById('tasklist');
const taskCounter = document.getElementById('taskCounter');
const clearCompletedBtn = document.getElementById('clearCompletedBtn');

// On sélectionne TOUS les boutons de filtres d'un coup
// (Assure-toi que tes boutons ont bien la classe 'filter-btn' dans ton HTML)
const filterButtons = document.querySelectorAll('.filter-btn');

// ==========================================
// 2. MÉMOIRE ET ÉTAT DE L'APPLICATION
// ==========================================
let todo = [];
let currentFilter = 'all'; // Retient le filtre actif : 'all', 'active' ou 'completed'

// ==========================================
// 3. FONCTIONS DE LOGIQUE (LES ACTIONS)
// ==========================================

// Ajouter une tâche
function addTask(){
    const text = taskInput.value.trim();
    
    if (text === ""){
        alert("Veuillez saisir une tache non vide.");
        return;
    }
    
    const newTodo = {
        id: Date.now(),
        text: text,
        completed: false
    };
    
    todo.unshift(newTodo);
    taskInput.value = "";
    renderTodo();
}

// Cocher / Décocher une tâche
function toggleTask(id) {
    todo = todo.map(item => {
        if (item.id === id){
            return {...item, completed: !item.completed};
        }
        return item;
    });
    renderTodo(); 
}

// Supprimer une tâche unique
function deleteTask(id) {
    todo = todo.filter(item => item.id !== id);
    renderTodo();
}

// ==========================================
// 4. LA GRANDE FONCTION D'AFFICHAGE (RENDER)
// ==========================================
function renderTodo(){
    // Étape A : On vide l'écran
    tasklist.innerHTML = "";
    
    // Étape B : ON FILTRE LES TÂCHES avant de les afficher (Correction de tes filtres !)
    let filteredTodo = todo;
    
    if (currentFilter === 'active') {
        // On ne garde que les tâches NON cochées
        filteredTodo = todo.filter(item => !item.completed);
    } else if (currentFilter === 'completed') {
        // On ne garde que les tâches COCHÉES
        filteredTodo = todo.filter(item => item.completed);
    }

    // Étape C : On dessine uniquement les tâches filtrées
    filteredTodo.forEach(item => {
        const li = document.createElement('li');
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = item.completed;
        checkbox.addEventListener('change', () => toggleTask(item.id));
        
        const span = document.createElement('span');
        span.className = 'task-text';
        span.textContent = item.text;
        
        if (item.completed){
            span.classList.add('completed');
        }
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'supprimer';
        deleteBtn.addEventListener('click', () => deleteTask(item.id));
        
        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteBtn);

        tasklist.appendChild(li);
    });

    // Étape D : MISE À JOUR DU COMPTEUR (Correction de ton compteur !)
    // On compte combien de tâches ont 'completed === false'
    const activeTasksCount = todo.filter(item => !item.completed).length;
    
    if (activeTasksCount <= 1) {
        taskCounter.textContent = `${activeTasksCount} tâche restante`;
    } else {
        taskCounter.textContent = `${activeTasksCount} tâches restantes`;
    }
}

// ==========================================
// 5. ÉCOUTEURS D'ÉVÉNEMENTS (LES BRANCHEMENTS)
// ==========================================

// Clic sur le bouton Ajouter
addbtn.addEventListener('click', addTask);

// Touche Entrée du clavier
taskInput.addEventListener('keypress', (e) => {
    if(e.key === 'Enter') addTask();
});

// Branchement des Filtres (Toutes, Actives, Terminées)
filterButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
        // 1. On retire le style "active" de tous les boutons
        filterButtons.forEach(b => b.classList.remove('active'));
        // 2. On ajoute le style "active" sur le bouton cliqué
        e.target.classList.add('active');
        
        // 3. On récupère la valeur du filtre (all, active, completed)
        currentFilter = e.target.getAttribute('data-filter');
        
        // 4. On rafraîchit l'affichage
        renderTodo();
    });
});

// Branchement du bouton "Effacer les terminées" (Correction de ton bouton Effacer !)
clearCompletedBtn.addEventListener('click', () => {
    // On ne garde dans le tableau que les tâches qui ne sont PAS terminées
    todo = todo.filter(item => !item.completed);
    // On rafraîchit l'affichage
    renderTodo();
});