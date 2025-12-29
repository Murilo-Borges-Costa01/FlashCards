// =======================================================
// CARREGA OS FLASHCARDS DO LOCALSTORAGE AO INICIAR O APP
// Se não existir nada salvo, cria um array vazio
// =======================================================
let flashcards = JSON.parse(localStorage.getItem('flashcards')) || [];

// =======================================================
// CAPTURA DOS ELEMENTOS DO HTML
// =======================================================
const flashcardForm = document.getElementById('flashcardForm');        // Formulário de criação
const questionInput = document.getElementById('question');            // Input da pergunta
const answerInput = document.getElementById('answer');                // Input da resposta
const flashcardsContainer = document.getElementById('flashcardsContainer'); // Container dos cards
const emptyMessage = document.getElementById('emptyMessage');         // Mensagem quando não há cards
const feedback = document.getElementById('feedback');                 // Mensagem de feedback

// =======================================================
// SALVA O ARRAY DE FLASHCARDS NO LOCALSTORAGE
// =======================================================
function saveToLocalStorage() {
    localStorage.setItem('flashcards', JSON.stringify(flashcards));
}

// =======================================================
// MOSTRA MENSAGEM DE FEEDBACK TEMPORÁRIA
// =======================================================
function showFeedback(message) {
    feedback.textContent = message;      // Insere o texto
    feedback.classList.add('show');      // Ativa animação / visibilidade

    setTimeout(() => {
        feedback.classList.remove('show'); // Remove após 3 segundos
    }, 3000);
}

// =======================================================
// CRIA O HTML DE UM FLASHCARD
// =======================================================
function createFlashcardElement(flashcard, index) {
    const wrapper = document.createElement('div');
    wrapper.className = 'flashcard-wrapper';

    wrapper.innerHTML = `
        <div class="flashcard" onclick="flipCard(this)">
            <!-- FRENTE DO CARD -->
            <div class="flashcard-side flashcard-front">
                <div class="flashcard-content">${flashcard.question}</div>
                <small style="opacity: 0.8;">Clique para ver a resposta</small>
            </div>

            <!-- VERSO DO CARD -->
            <div class="flashcard-side flashcard-back">
                <div class="flashcard-content">${flashcard.answer}</div>
                <div class="flashcard-actions">
                    <button class="btn btn-small btn-delete" onclick="deleteFlashcard(event, ${index})">
                        Excluir
                    </button>
                </div>
            </div>
        </div>
    `;

    return wrapper;
}

// =======================================================
// RENDERIZA TODOS OS FLASHCARDS NA TELA
// =======================================================
function renderFlashcards() {
    flashcardsContainer.innerHTML = ''; // Limpa a tela antes de renderizar

    // Se não existir nenhum card, mostra a mensagem vazia
    if (flashcards.length === 0) {
        emptyMessage.style.display = 'block';
        return;
    }

    emptyMessage.style.display = 'none';

    // Percorre todos os cards e adiciona na tela
    flashcards.forEach((flashcard, index) => {
        const element = createFlashcardElement(flashcard, index);
        flashcardsContainer.appendChild(element);
    });
}

// =======================================================
// FAZ O CARD VIRAR (PERGUNTA <-> RESPOSTA)
// =======================================================
function flipCard(cardElement) {
    cardElement.classList.toggle('flipped');
}

// =======================================================
// EVENTO DE ENVIO DO FORMULÁRIO
// =======================================================
flashcardForm.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede recarregar a página

    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();

    // Não permite salvar campos vazios
    if (!question || !answer) return;

    // Cria novo flashcard
    const newFlashcard = {
        id: Date.now(),
        question: question,
        answer: answer,
        createdAt: new Date().toISOString()
    };

    flashcards.push(newFlashcard); // Adiciona no array
    saveToLocalStorage();         // Salva no localStorage

    // Limpa os campos
    questionInput.value = '';
    answerInput.value = '';

    renderFlashcards();          // Atualiza tela
    showFeedback('Flashcard adicionado com sucesso!');
    questionInput.focus();       // Volta o foco para a pergunta
});

// =======================================================
// REMOVE UM FLASHCARD
// =======================================================
function deleteFlashcard(event, index) {
    event.stopPropagation(); // Impede virar o card ao clicar no botão

    if (confirm('Tem certeza que deseja excluir este flashcard?')) {
        flashcards.splice(index, 1); // Remove do array
        saveToLocalStorage();       // Atualiza o localStorage
        renderFlashcards();        // Atualiza tela
        showFeedback('Flashcard excluído com sucesso!');
    }
}

// =======================================================
// PRIMEIRA RENDERIZAÇÃO AO ABRIR A PÁGINA
// =======================================================
renderFlashcards();
