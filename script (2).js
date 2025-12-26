const initialHobbies = [
    {
        name: "Спорт",
        description: "Тренажерный зал",
        level: "Продвинутый",
        since: "2025 года",
        frequency: "3 раза в неделю"
    },
    {
        name: "Шахматы",
        description: "Классические шахматы",
        level: "Средний",
        since: "Детства",
        frequency: "По настроению"
    },
    {
        name: "Программирование",
        description: "Python, веб-разработка",
        level: "Начальный",
        since: "2024 года",
        frequency: "3-4 раза в неделю"
    }
];

let hobbies = [];
let currentSlide = 0;
let slideInterval;

const form = document.getElementById('hobby-form');
const hobbiesTbody = document.getElementById('hobbies-tbody');
const resetButton = document.getElementById('reset-button');
const slider = document.querySelector('.slider');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const indicators = document.querySelectorAll('.indicator');

document.addEventListener('DOMContentLoaded', function() {
    loadHobbiesFromStorage();
    renderHobbiesTable();
    initializeSlider();
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        addHobby();
    });
    
    resetButton.addEventListener('click', resetHobbies);
    
    prevBtn.addEventListener('click', showPrevSlide);
    nextBtn.addEventListener('click', showNextSlide);
    
    indicators.forEach(indicator => {
        indicator.addEventListener('click', function() {
            const slideIndex = parseInt(this.getAttribute('data-slide'));
            goToSlide(slideIndex);
        });
    });
});


function validateForm() {
    let isValid = true;
    const fields = ['hobby-name', 'hobby-description', 'hobby-level', 'hobby-since', 'hobby-frequency'];
    
    fields.forEach(fieldId => {
        const input = document.getElementById(fieldId);
        const errorElement = document.getElementById(`error-${fieldId}`);
        
        input.classList.remove('error');
        errorElement.textContent = '';
    });
    
    fields.forEach(fieldId => {
        const input = document.getElementById(fieldId);
        const errorElement = document.getElementById(`error-${fieldId}`);
        
        if (!input.value.trim()) {
            input.classList.add('error');
            errorElement.textContent = 'Это поле обязательно для заполнения';
            isValid = false;
        }
    });
    
    return isValid;
}

function addHobby() {
    if (!validateForm()) {
        return;
    }
    
    const newHobby = {
        name: document.getElementById('hobby-name').value.trim(),
        description: document.getElementById('hobby-description').value.trim(),
        level: document.getElementById('hobby-level').value,
        since: document.getElementById('hobby-since').value.trim(),
        frequency: document.getElementById('hobby-frequency').value.trim()
    };
    
    hobbies.push(newHobby);
    saveHobbiesToStorage();
    renderHobbiesTable();
    clearForm();
    
    document.getElementById('hobbies-table').scrollIntoView({ behavior: 'smooth' });
}

function clearForm() {
    form.reset();
    
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
    });
    
    const errorInputs = document.querySelectorAll('.error');
    errorInputs.forEach(input => {
        input.classList.remove('error');
    });
}

function renderHobbiesTable() {
    hobbiesTbody.innerHTML = '';
    
    hobbies.forEach((hobby, index) => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${hobby.name}</td>
            <td>${hobby.description}</td>
            <td>${hobby.level}</td>
            <td>${hobby.since}</td>
            <td>${hobby.frequency}</td>
            <td>
                <button class="delete-btn" data-index="${index}">Удалить</button>
            </td>
        `;
        
        hobbiesTbody.appendChild(row);
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            deleteHobby(index);
        });
    });
}

function deleteHobby(index) {
    if (confirm('Вы уверены, что хотите удалить это увлечение?')) {
        hobbies.splice(index, 1);
        saveHobbiesToStorage();
        renderHobbiesTable();
    }
}

function resetHobbies() {
    if (confirm('Вы уверены, что хотите сбросить все данные? Это действие нельзя отменить.')) {
        hobbies = [...initialHobbies];
        saveHobbiesToStorage();
        renderHobbiesTable();
        clearForm();
    }
}

function saveHobbiesToStorage() {
    try {
        localStorage.setItem('hobbiesData', JSON.stringify(hobbies));
    } catch (e) {
        console.error('Ошибка при сохранении в localStorage:', e);
    }
}

function loadHobbiesFromStorage() {
    try {
        const savedData = localStorage.getItem('hobbiesData');
        if (savedData) {
            hobbies = JSON.parse(savedData);
        } else {
            hobbies = [...initialHobbies];
        }
    } catch (e) {
        console.error('Ошибка при загрузке из localStorage:', e);
        hobbies = [...initialHobbies];
    }
}


function initializeSlider() {
    slideInterval = setInterval(showNextSlide, 5000);
    
    const sliderContainer = document.querySelector('.slider-container');
    sliderContainer.addEventListener('mouseenter', () => {
        clearInterval(slideInterval);
    });
    
    sliderContainer.addEventListener('mouseleave', () => {
        clearInterval(slideInterval);
        slideInterval = setInterval(showNextSlide, 5000);
    });
}


function showPrevSlide() {
    currentSlide--;
    if (currentSlide < 0) {
        currentSlide = 3; 
    }
    updateSlider();
}

function showNextSlide() {
    currentSlide++;
    if (currentSlide > 3) {
        currentSlide = 0; 
    }
    updateSlider();
}

function goToSlide(slideIndex) {
    currentSlide = slideIndex;
    updateSlider();
}

function updateSlider() {
    const translateX = -currentSlide * 25;
    slider.style.transform = `translateX(${translateX}%)`;
    
    indicators.forEach((indicator, index) => {
        if (index === currentSlide) {
            indicator.classList.add('active');
        } else {
            indicator.classList.remove('active');
        }
    });
    
    clearInterval(slideInterval);
    slideInterval = setInterval(showNextSlide, 5000);
}