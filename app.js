const bookSelect = document.getElementById('book-select');
const translationSelect = document.getElementById('translation-select');
const layoutSelect = document.getElementById('layout-select');
const contentDiv = document.getElementById('content');

let currentBook = 1;
let currentTranslation = 'none';
let currentLayout = 'side-by-side';

function renderContent() {
    const book = booksData[currentBook];
    
    if (!book || !book.chapters || book.chapters.length === 0) {
        contentDiv.innerHTML = '<div class="no-translation">This book has not been added yet.</div>';
        return;
    }

    let html = '';

    if (currentLayout === 'side-by-side' && currentTranslation !== 'none') {
        html = '<div class="text-container side-by-side">';
        html += '<div class="latin-column">';
        book.chapters.forEach(chapter => {
            html += `<div class="chapter">
                <h2 class="chapter-title">Caput ${chapter.number}</h2>
                <div class="latin-text">${chapter.latin}</div>
            </div>`;
        });
        html += '</div>';
        
        html += '<div class="translation-column">';
        book.chapters.forEach(chapter => {
            const translation = chapter.translations && chapter.translations[currentTranslation] 
                ? chapter.translations[currentTranslation] 
                : '<em>Translation not available yet</em>';
            html += `<div class="chapter">
                <h2 class="chapter-title">Chapter ${chapter.number}</h2>
                <div class="translation-text">${translation}</div>
            </div>`;
        });
        html += '</div>';
        html += '</div>';
    } else if (currentLayout === 'interlinear' && currentTranslation !== 'none') {
        html = '<div class="text-container interlinear">';
        book.chapters.forEach(chapter => {
            html += `<div class="chapter">
                <h2 class="chapter-title">Caput ${chapter.number}</h2>
                <div class="interlinear-content">`;
            
            if (chapter.sentences && chapter.sentences.length > 0) {
                chapter.sentences.forEach(sentence => {
                    const trans = sentence[currentTranslation] || sentence.en || '<em>Translation not available</em>';
                    html += `<div class="sentence-pair">
                        <div class="latin-line">${sentence.latin}</div>
                        <div class="translation-line">${trans}</div>
                    </div>`;
                });
            } else {
                const translation = chapter.translations && chapter.translations[currentTranslation] 
                    ? chapter.translations[currentTranslation] 
                    : '<em>Translation not available yet</em>';
                html += `<div class="latin-block">${chapter.latin}</div>
                    <div class="translation-block">${translation}</div>`;
            }
            
            html += `</div></div>`;
        });
        html += '</div>';
    } else if (currentLayout === 'translation-only' && currentTranslation !== 'none') {
        html = '<div class="text-container translation-only">';
        book.chapters.forEach(chapter => {
            const translation = chapter.translations && chapter.translations[currentTranslation] 
                ? chapter.translations[currentTranslation] 
                : '<em>Translation not available yet</em>';
            html += `<div class="chapter">
                <h2 class="chapter-title">Chapter ${chapter.number}</h2>
                <div class="translation-text">${translation}</div>
            </div>`;
        });
        html += '</div>';
    } else {
        html = '<div class="text-container">';
        book.chapters.forEach(chapter => {
            html += `<div class="chapter">
                <h2 class="chapter-title">Caput ${chapter.number}</h2>
                <div class="latin-text">${chapter.latin}</div>
            </div>`;
        });
        html += '</div>';
    }

    contentDiv.innerHTML = html;
}

bookSelect.addEventListener('change', (e) => {
    currentBook = parseInt(e.target.value);
    renderContent();
});

translationSelect.addEventListener('change', (e) => {
    currentTranslation = e.target.value;
    
    if (currentTranslation === 'none') {
        currentLayout = 'side-by-side';
        layoutSelect.value = 'side-by-side';
    }
    
    renderContent();
});

layoutSelect.addEventListener('change', (e) => {
    currentLayout = e.target.value;
    renderContent();
});

renderContent();
