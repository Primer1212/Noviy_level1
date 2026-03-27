<?php
header('Content-Type: application/json');

// Проверка метода запроса (разрешаем только POST)
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    
    // Получение и базовая очистка данных от вредоносного кода
    $name = htmlspecialchars(trim($_POST['name'] ?? ''));
    $phone = htmlspecialchars(trim($_POST['phone'] ?? ''));
    $email = htmlspecialchars(trim($_POST['email'] ?? ''));

    // Простая валидация полей
    if (empty($name) || empty($phone) || empty($email)) {
        echo json_encode(['success' => false, 'message' => 'Пожалуйста, заполните все обязательные поля.']);
        exit;
    }

    /*
     * ИМИТАЦИЯ ОТПРАВКИ В TELEGRAM БОТА
     * По заданию: "отправка данных через PHP, имитация отправки в Telegram-бота, без реальной интеграции (оставить комментарий)"
     * 
     * КАК ЭТО ДОЛЖНО РАБОТАТЬ В РЕАЛЬНОМ ПРОЕКТЕ:
     * 1. Создать бота в BotFather и получить токен
     * 2. Узнать chat_id куда отправлять сообщения
     * 
     * $botToken = "ВАШ_ТОКЕН_БОТА";
     * $chatId = "ВАШ_CHAT_ID";
     * 
     * // Формируем сообщение
     * $text = "Новый покупатель!\n";
     * $text .= "ФИО покупателя: " . $name . "\n";
     * $text .= "Номер тел: " . $phone . "\n";
     * $text .= "Email: " . $email . "\n";
     * 
     * // Отправка через API Telegram
     * $url = "https://api.telegram.org/bot" . $botToken . "/sendMessage?chat_id=" . $chatId . "&text=" . urlencode($text);
     * 
     * // Выполняем запрос (можно использовать cURL для надежности)
     * // $response = file_get_contents($url);
     */

    // Так как нам нужна только имитация, мы всегда возвращаем успех
    $isSuccess = true;

    if ($isSuccess) {
        echo json_encode(['success' => true, 'message' => 'Заявка отправлена (имитация).']);
    } else {
        echo json_encode(['success' => false, 'message' => 'Произошла ошибка при отправке в Telegram.']);
    }

} else {
    // Если обратились не через POST метод
    echo json_encode(['success' => false, 'message' => 'Неверный метод запроса. Ожидается POST.']);
}
?>