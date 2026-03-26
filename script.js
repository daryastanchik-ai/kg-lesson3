let currentSlide = 1;
const totalSlides = 14; 

function updatePresentation() {
    document.querySelectorAll('.slide').forEach((slide, index) => {
        slide.classList.remove('active');
        if (index + 1 === currentSlide) slide.classList.add('active');
    });
    document.getElementById('slide-counter').innerText = `${currentSlide} / ${totalSlides}`;
}

function nextSlide() { if (currentSlide < totalSlides) { currentSlide++; updatePresentation(); } }
function prevSlide() { if (currentSlide > 1) { currentSlide--; updatePresentation(); } }

function checkPin(inputId, correctPin, targetSlide) {
    const input = document.getElementById(inputId);
    const errorMsg = document.getElementById('err-' + inputId.split('-')[1]);
    
    if (input.value === correctPin) {
        currentSlide = targetSlide;
        updatePresentation();
        input.value = '';
        errorMsg.classList.add('hidden');
        if (targetSlide === 11) startMegaSim();
    } else {
        errorMsg.classList.remove('hidden');
        input.value = '';
        input.focus();
    }
}

function checkQuiz(btn, questionNum, isCorrect) {
    if (isCorrect) {
        btn.style.backgroundColor = '#4ade80';
        btn.style.borderColor = '#22c55e';
        btn.style.color = '#000';
        if (questionNum === 1) {
            document.getElementById('quiz-1').classList.add('hidden');
            document.getElementById('quiz-2').classList.remove('hidden');
        } else if (questionNum === 2) {
            document.getElementById('next-btn-3').classList.remove('hidden');
        }
    } else {
        btn.style.animation = 'none'; void btn.offsetWidth; btn.style.animation = 'shake 0.4s';
        btn.style.backgroundColor = '#f87171';
        btn.style.borderColor = '#dc2626';
        setTimeout(() => { btn.style.backgroundColor = ''; btn.style.borderColor = ''; }, 500);
    }
}

function finishLesson(element) {
    element.style.borderColor = "#38a169";
    element.style.transform = "scale(1.1)";
    setTimeout(() => { alert("Полет успешно завершен! Ты супер-хакер! 🚀"); }, 500);
}

// === LIGHTBOX (УВЕЛИЧЕНИЕ КАРТИНОК) ===
function openLightbox(src) {
    const lightbox = document.getElementById('lightbox');
    document.getElementById('lightbox-image').src = src;
    lightbox.classList.add('active');
}

function closeLightbox() {
    document.getElementById('lightbox').classList.remove('active');
}

// === ВЫБОР ОС И ИКОНОК ===
let currentOS = 'windows';

function selectOS(os) {
    currentOS = os;
    const desktop = document.getElementById('os-desktop');
    const fwIcon = document.getElementById('fw-os-icon');
    const fwTitle = document.getElementById('fw-os-title');

    if (os === 'windows') {
        desktop.className = 'win-desktop-sim w-100 windows-mode mega-sim-container';
        fwIcon.src = document.getElementById('win-taskbar-icon').src;
        fwTitle.innerText = 'Проводник';
    } else {
        desktop.className = 'win-desktop-sim w-100 macos-mode mega-sim-container';
        fwIcon.src = document.getElementById('mac-dock-icon').src;
        fwTitle.innerText = 'Finder';
    }
    nextSlide();
}

// === АВТОПЕРЕВОД ===
const enToRu = {
    'q': 'й', 'w': 'ц', 'e': 'у', 'r': 'к', 't': 'е', 'y': 'н', 'u': 'г', 'i': 'ш', 'o': 'щ', 'p': 'з', '[': 'х', ']': 'ъ',
    'a': 'ф', 's': 'ы', 'd': 'в', 'f': 'а', 'g': 'п', 'h': 'р', 'j': 'о', 'k': 'л', 'l': 'д', ';': 'ж', "'": 'э',
    'z': 'я', 'x': 'ч', 'c': 'с', 'v': 'м', 'b': 'и', 'n': 'т', 'm': 'ь', ',': 'б', '.': 'ю', '/': '.'
};

function translateRu(str) {
    let converted = '';
    for(let i=0; i<str.length; i++) {
        let char = str[i].toLowerCase();
        if(enToRu[char]) {
            converted += (str[i] === str[i].toUpperCase() && str[i] !== str[i].toLowerCase()) ? enToRu[char].toUpperCase() : enToRu[char];
        } else {
            converted += str[i];
        }
    }
    return converted;
}

// === МЕГА-СИМУЛЯТОР ===
let simStep = 1;

const hudTexts = {
    1: "<b>Шаг 1:</b> Кликни <b>ПРАВОЙ</b> кнопкой мыши по пустому месту, наведи на <b>Создать</b> и выбери <b>Папку</b>. Введи название <b>Фото</b> и нажми Enter.",
    2: "<b>Шаг 2:</b> Отлично! Теперь перетащи две картинки в созданную папку <b>Фото</b> (зажав левую кнопку).",
    3: "<b>Шаг 3:</b> Снова <b>ПРАВЫЙ клик</b> -> Создать -> Папку. Введи название <b>Музыка</b> и нажми Enter.",
    4: "<b>Шаг 4:</b> Перетащи два файла с нотами в папку <b>Музыка</b>.",
    5: "<b>Шаг 5:</b> Сделай <b>ДВОЙНОЙ клик</b> левой кнопкой по папке <b>Фото</b>, чтобы открыть её.",
    6: "<b>Шаг 6:</b> Внутри папки кликни <b>ПРАВОЙ</b> кнопкой по файлу 12345.jpg, выбери <b>Переименовать</b>, напиши <b>Звезда</b> и нажми Enter.",
    7: "<b>Шаг 7:</b> Закрой окно. Удали <b>Мусор</b> со стола -> кликни по нему <b>ПРАВОЙ</b> кнопкой и нажми 'Удалить'."
};

function updateSimHud() {
    document.getElementById('sim-hud').innerHTML = hudTexts[simStep];
}

function startMegaSim() {
    simStep = 1;
    updateSimHud();
}

function hideContextMenus() {
    document.querySelectorAll('.context-menu').forEach(m => m.classList.add('hidden'));
}

// 1. Отображение главного меню
function showDesktopMenu(e) {
    e.preventDefault();
    hideContextMenus();
    if (e.target.id !== 'desktop-grid') return; 
    if (simStep !== 1 && simStep !== 3) return; 

    const menu = document.getElementById('desktop-menu');
    const desktop = document.getElementById('os-desktop');
    const rect = desktop.getBoundingClientRect();
    
    menu.style.left = (e.clientX - rect.left) + 'px';
    menu.style.top = (e.clientY - rect.top) + 'px';
    menu.classList.remove('hidden');
}

function showSubmenu(e) {
    const parentMenu = document.getElementById('desktop-menu');
    const submenu = document.getElementById('submenu-create');
    submenu.style.left = (parentMenu.offsetLeft + parentMenu.offsetWidth - 5) + 'px';
    submenu.style.top = (parentMenu.offsetTop + 100) + 'px';
    submenu.classList.remove('hidden');
}

// 2. Создание папки 
function actionCreateFolder() {
    hideContextMenus();
    
    const grid = document.getElementById('desktop-grid');
    const folder = document.createElement('div');
    folder.className = 'win-icon dropzone';
    folder.id = (simStep === 1) ? 'folder-photo' : 'folder-music';
    
    // ПАПКА СМАЙЛИК
    folder.innerHTML = `
        <div class="sys-emoji" style="font-size: 2.5rem; margin-bottom:5px;">📁</div>
        <input type="text" class="inline-input" id="folder-input" value="Новая папка">
    `;
    
    grid.insertBefore(folder, document.getElementById('file-img-1'));
    
    const input = document.getElementById('folder-input');
    input.focus();
    input.select();

    input.addEventListener('input', function() {
        this.value = translateRu(this.value);
    });

    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            let val = this.value.toLowerCase();
            
            if (simStep === 1 && val.includes('фото')) {
                finishFolderCreation(folder, 'Фото');
                document.getElementById('file-img-1').classList.remove('hidden');
                document.getElementById('file-img-2').classList.remove('hidden');
                simStep++; updateSimHud(); setupDropzones();
                
            } else if (simStep === 3 && val.includes('музыка')) {
                finishFolderCreation(folder, 'Музыка');
                document.getElementById('file-music-1').classList.remove('hidden');
                document.getElementById('file-music-2').classList.remove('hidden');
                document.getElementById('file-junk-1').classList.remove('hidden');
                simStep++; updateSimHud(); setupDropzones();
                
            } else {
                alert(`Напиши правильное название: ${simStep === 1 ? 'Фото' : 'Музыка'}`);
                this.focus(); this.select();
            }
        }
    });
}

function finishFolderCreation(folderElement, name) {
    folderElement.innerHTML = `<div class="sys-emoji" style="font-size: 2.5rem; margin-bottom:5px;">📁</div><span style="color:white; text-shadow: 1px 1px 3px black;">${name}</span>`;
    if (name === 'Фото') folderElement.ondblclick = openFolderWindow;
}

// 3. Drag and Drop
let draggedItem = null;
function drag(e) { draggedItem = e.target; setTimeout(() => e.target.classList.add('dragging'), 0); }
document.addEventListener('dragend', e => { if(e.target.classList) e.target.classList.remove('dragging'); });

function setupDropzones() {
    document.querySelectorAll('.dropzone').forEach(zone => {
        zone.ondragover = e => { e.preventDefault(); zone.classList.add('dragover'); };
        zone.ondragleave = e => zone.classList.remove('dragover');
        zone.ondrop = e => {
            e.preventDefault();
            zone.classList.remove('dragover');
            
            if (simStep === 2 && zone.id === 'folder-photo' && draggedItem.id.includes('file-img')) {
                draggedItem.classList.add('hidden');
                checkStep2Complete();
            }
            if (simStep === 4 && zone.id === 'folder-music' && draggedItem.id.includes('file-music')) {
                draggedItem.classList.add('hidden');
                checkStep4Complete();
            }
        };
    });
}

let imgCount = 0;
function checkStep2Complete() { imgCount++; if(imgCount >= 2) { simStep++; updateSimHud(); } }

let musicCount = 0;
function checkStep4Complete() { musicCount++; if(musicCount >= 2) { simStep++; updateSimHud(); } }

// 4. Открытие папки
function openFolderWindow() {
    if (simStep === 5) {
        document.getElementById('folder-window').classList.remove('hidden');
        simStep++; updateSimHud();
    }
}

// 5. Переименование
function showRenameMenu(e) {
    e.preventDefault();
    e.stopPropagation(); 
    hideContextMenus();
    if (simStep !== 6) return;
    
    const menu = document.getElementById('rename-menu');
    const desktop = document.getElementById('os-desktop');
    const rect = desktop.getBoundingClientRect();
    
    let topPos = e.clientY - rect.top;
    if (topPos > rect.height - 220) {
        topPos -= 200; 
    }
    
    menu.style.left = (e.clientX - rect.left) + 'px';
    menu.style.top = topPos + 'px';
    menu.classList.remove('hidden');
}

function actionRename() {
    hideContextMenus();
    
    const fileContainer = document.getElementById('file-to-rename');
    fileContainer.innerHTML = `
        <img src="img/planet.png" alt="Фото" style="height: 40px; margin-bottom:5px;">
        <input type="text" class="inline-input" id="rename-input" value="12345">
    `;
    
    const input = document.getElementById('rename-input');
    input.focus(); input.select();

    input.addEventListener('input', function() { this.value = translateRu(this.value); });
    
    input.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            if (this.value.toLowerCase().includes('звезда')) {
                fileContainer.innerHTML = `<img src="img/star.png" alt="Звезда" style="height: 40px; margin-bottom:5px;"><span style="color: black; font-weight: bold;">Звезда.jpg</span>`;
                simStep++; updateSimHud();
            } else {
                alert("Назови файл 'Звезда'!");
                this.focus(); this.select();
            }
        }
    });
}

// 6. Удаление мусора
function showTrashFileMenu(e) {
    e.preventDefault();
    e.stopPropagation(); 
    hideContextMenus();
    if (simStep !== 7) return;
    
    const menu = document.getElementById('trash-file-menu');
    const desktop = document.getElementById('os-desktop');
    const rect = desktop.getBoundingClientRect();
    
    let topPos = e.clientY - rect.top;
    if (topPos > rect.height - 180) {
        topPos -= 160; 
    }
    
    menu.style.left = (e.clientX - rect.left) + 'px';
    menu.style.top = topPos + 'px';
    menu.classList.remove('hidden');
}

function actionDeleteJunk() {
    hideContextMenus();
    document.getElementById('file-junk-1').classList.add('hidden');
    
    document.getElementById('sim-hud').innerHTML = '<b>Миссия выполнена! Идеальный порядок.</b>';
    document.getElementById('sim-hud').style.backgroundColor = '#38a169';
    document.getElementById('next-btn-sim').classList.remove('hidden');
}

// Кнопка закрытия окна на Mac
document.getElementById('mac-close-btn').addEventListener('click', function() {
    document.getElementById('folder-window').classList.add('hidden');
});

document.addEventListener('DOMContentLoaded', setupDropzones);