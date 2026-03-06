// Получаем ссылку на элемент div, куда будем выводить результаты
const resultDiv = document.getElementById("result");

// ПОЛУЧЕНИЕ ВСЕХ ПОСТОВ
// Функция для GET-запроса всех постов
async function getAllPosts() {
    // Показываем индикатор загрузки
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Загрузка постов...</p>`;
    
    try {
        // Выполняем GET-запрос к API
        const response = await fetch("https://jsonplaceholder.typicode.com/posts");
        
        // Проверяем, успешен ли запрос (статус 200-299)
        if (!response.ok) {
            throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        }
        
        // Преобразуем ответ в JSON
        const posts = await response.json();
        
        // Начинаем формировать HTML для вывода
        let html = `<h3 class="text-xl font-bold mb-4">Найдено ${posts.length} постов (показаны первые 10)</h3>`;
        
        // Выводим только первые 10 постов, чтобы не перегружать страницу
        posts.slice(0, 10).forEach((post) => {
            html += `
                <div class="mb-6 p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                    <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
                    <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                    <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                        👤 User ID: ${post.userId} • Post ID: ${post.id}
                    </div>
                </div>
            `;
        });
        
        // Вставляем HTML в страницу
        resultDiv.innerHTML = html;
        
    } catch (error) {
        // Обрабатываем ошибки
        resultDiv.innerHTML = `
            <p class="text-red-600 font-medium">Ошибка: ${error.message}</p>
            <p class="text-sm text-gray-500 mt-2">Проверьте консоль (F12) для деталей</p>
        `;
        console.error("Ошибка при получении постов:", error);
    }
}

// ПОЛУЧЕНИЕ ПОСТА №5
// Функция для GET-запроса конкретного поста
async function getPost5() {
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Загрузка поста №5...</p>`;
    
    try {
        // Выполняем GET-запрос к конкретному посту
        const response = await fetch("https://jsonplaceholder.typicode.com/posts/5");
        
        if (!response.ok) {
            throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        }
        
        const post = await response.json();
        
        // Формируем HTML для одного поста
        let html = `
            <h3 class="text-xl font-bold mb-4">Пост №${post.id}</h3>
            <div class="p-5 border border-gray-200 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-700/30">
                <h4 class="text-lg font-semibold mb-2">${post.title}</h4>
                <p class="text-gray-700 dark:text-gray-300">${post.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    👤 User ID: ${post.userId} • Post ID: ${post.id}
                </div>
            </div>
        `;
        
        resultDiv.innerHTML = html;
        
    } catch (error) {
        resultDiv.innerHTML = `
            <p class="text-red-600 font-medium">Ошибка: ${error.message}</p>
            <p class="text-sm text-gray-500 mt-2">Проверьте консоль (F12) для деталей</p>
        `;
        console.error("Ошибка при получении поста:", error);
    }
}

// СОЗДАНИЕ НОВОГО ПОСТА 
// Функция для POST-запроса (создание нового поста)
async function createPost() {
    resultDiv.innerHTML = `<p class="text-center text-gray-500 animate-pulse">Создание нового поста...</p>`;
    
    try {
        // Данные для нового поста
        const newPost = {
            title: "Мой новый пост из браузера",
            body: "Этот пост был создан через JavaScript с помощью fetch API",
            userId: 1
        };
        
        // Выполняем POST-запрос
        const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST", // Указываем метод POST
            headers: {
                "Content-Type": "application/json" // Говорим, что отправляем JSON
            },
            body: JSON.stringify(newPost) // Преобразуем объект в JSON-строку
        });
        
        if (!response.ok) {
            throw new Error(`HTTP ошибка! Статус: ${response.status}`);
        }
        
        const createdPost = await response.json();
        
        // Показываем результат
        let html = `
            <h3 class="text-xl font-bold mb-4 text-green-600">Пост успешно создан!</h3>
            <div class="p-5 border border-green-200 dark:border-green-900 rounded-lg bg-green-50 dark:bg-green-900/20">
                <h4 class="text-lg font-semibold mb-2">${createdPost.title}</h4>
                <p class="text-gray-700 dark:text-gray-300">${createdPost.body}</p>
                <div class="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    👤 User ID: ${createdPost.userId} • Post ID: ${createdPost.id} (сгенерирован сервером)
                </div>
            </div>
        `;
        
        resultDiv.innerHTML = html;
        
    } catch (error) {
        resultDiv.innerHTML = `
            <p class="text-red-600 font-medium">Ошибка при создании: ${error.message}</p>
            <p class="text-sm text-gray-500 mt-2">Проверьте консоль (F12) для деталей</p>
        `;
        console.error("Ошибка при создании поста:", error);
    }
}

// НАВЕШИВАНИЕ ОБРАБОТЧИКОВ
// Ждём полной загрузки DOM перед назначением обработчиков
document.addEventListener("DOMContentLoaded", function() {
    // Находим кнопки по их ID
    const getPostsBtn = document.getElementById("getPostsBtn");
    const getPost5Btn = document.getElementById("getPost5Btn");
    const createPostBtn = document.getElementById("createPostBtn");
    
    // Назначаем обработчики событий (функции будут вызваны при клике)
    getPostsBtn.addEventListener("click", getAllPosts);
    getPost5Btn.addEventListener("click", getPost5);
    createPostBtn.addEventListener("click", createPost);
    
    console.log("Приложение готово к работе!");
});