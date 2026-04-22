document.addEventListener('DOMContentLoaded', () => {
    // Вземане на референции към DOM елементите
    const loadBtn = document.getElementById('loadBtn');
    const btnText = loadBtn.querySelector('.btn-text');
    const btnLoader = document.getElementById('btnLoader');
    const studentsContainer = document.getElementById('studentsContainer');
    const statusIndicator = document.getElementById('statusIndicator');
    const apiResponse = document.getElementById('apiResponse');

    // Функция за определяне на CSS променлива (цвят) според средния успех
    const getScoreColor = (score) => {
        if (score >= 5.50) return 'var(--grade-a)';
        if (score >= 4.50) return 'var(--grade-b)';
        if (score >= 3.50) return 'var(--grade-c)';
        return 'var(--grade-d)';
    };

    // Функция за създаване на HTML карта за всеки ученик
    const createStudentCard = (student, index) => {
        const scoreColor = getScoreColor(student.averageScore);
        
        const card = document.createElement('div');
        card.className = 'student-card';
        // Добавяне на закъснение за каскадна анимация
        card.style.animationDelay = `${index * 0.15}s`;
        
        // Задаване на цвета на успеха като CSS променлива за тази конкретна карта
        card.style.setProperty('--score-color', scoreColor);

        card.innerHTML = `
            <img src="${student.avatar}" alt="${student.name}" class="student-avatar" loading="lazy">
            <div class="student-info">
                <h2 class="student-name">${student.name}</h2>
                <div class="student-grade">Клас: ${student.grade}</div>
                <div class="stats">
                    <div class="stat-item">
                        <span class="stat-label">Успех</span>
                        <span class="stat-value">${student.averageScore.toFixed(2)}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">Статус</span>
                        <span class="stat-value" style="font-size: 1.1rem; padding-top: 0.2rem;">${student.status}</span>
                    </div>
                </div>
            </div>
        `;

        return card;
    };

    // Основна асинхронна функция за взимане на данни (Fetch API)
    const fetchStudents = async () => {
        // Промяна на състоянието на бутона към "зареждане"
        btnText.textContent = 'Зареждане...';
        btnLoader.style.display = 'block';
        loadBtn.disabled = true;
        
        statusIndicator.textContent = 'Изпращане на GET заявка...';
        statusIndicator.className = '';
        apiResponse.textContent = '...чакане на отговор от сървъра...';
        
        try {
            // Реално извикване на нашето локално API
            // Тук извикваме нашия нов локален NodeJS (Express) сървър,
            // който работи на порт 3000
            const response = await fetch('http://localhost:3000/api/students');
            
            // Забавяне от 1.5 секунди само за визуален ефект на зареждането и анимациите
            await new Promise(resolve => setTimeout(resolve, 1500));

            // Проверка дали HTTP статусът е ок (напр. 200 OK)
            if (!response.ok) {
                throw new Error(`Хей, възникна HTTP грешка! Статус код: ${response.status}`);
            }

            // Парсиране на JSON отговора
            const responseData = await response.json();
            
            // Обновяване на API дебъг панела със суровия отговор
            statusIndicator.textContent = '200 OK - Данните са получени успешно';
            statusIndicator.className = 'success';
            apiResponse.textContent = JSON.stringify(responseData, null, 4);

            // Показване на данните в потребителския интерфейс (UI)
            if (responseData.success && responseData.data && responseData.data.length > 0) {
                studentsContainer.innerHTML = ''; // Изчистване на празното състояние
                
                // Генериране на карти за всеки ученик от масива
                responseData.data.forEach((student, index) => {
                    const card = createStudentCard(student, index);
                    studentsContainer.appendChild(card);
                });
            } else {
                studentsContainer.innerHTML = `
                    <div class="empty-state">
                        <p>Сървърът върна празен списък с ученици.</p>
                    </div>`;
            }

        } catch (error) {
            console.error('Грешка при връзка с API:', error);
            
            statusIndicator.textContent = 'Възникна грешка при заявката';
            statusIndicator.className = 'error';
            apiResponse.textContent = "Error: " + error.message;
            
            studentsContainer.innerHTML = `
                <div class="empty-state" style="border-color: var(--grade-d);">
                    <p style="color: #f87171; font-weight: 600; font-size: 1.4rem; margin-bottom: 1rem;">Възникна грешка при зареждане на данните!</p>
                    <p style="font-size: 1.1rem; margin-top: 0.5rem; color: var(--text-primary);">Проверете дали Apache сървърът в XAMPP работи и дали файлът api.php е на правилното място.</p>
                    <p style="font-size: 0.9rem; margin-top: 1rem; color: var(--text-secondary);">${error.message}</p>
                </div>
            `;
        } finally {
            // Възстановяване на нормалното състояние на бутона след завършване
            btnText.textContent = 'Обнови данните от API';
            btnLoader.style.display = 'none';
            loadBtn.disabled = false;
        }
    };

    // Добавяне на слушател (event listener) за 'click' събитие върху бутона
    loadBtn.addEventListener('click', fetchStudents);
});
