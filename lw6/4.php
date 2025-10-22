<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = $_POST['date'];
    
    // Простейший парсинг даты (день и месяц)
    $nums = [];
    $current = '';
    for ($i = 0; $i < strlen($input); $i++) {
        if (is_numeric($input[$i])) {
            $current .= $input[$i];
        } elseif ($current !== '') {
            $nums[] = (int)$current;
            $current = '';
        }
    }
    if ($current !== '') {
        $nums[] = (int)$current;
    }
    
    // Берем первые два числа (день и месяц)
    $day = $nums[0] ?? 0;
    $month = $nums[1] ?? 0;
    
    // Определяем знак зодиака
    if ($month == 1 && $day >= 20 || $month == 2 && $day <= 18) $zodiac = "Водолей";
    elseif ($month == 2 && $day >= 19 || $month == 3 && $day <= 20) $zodiac = "Рыбы";
    elseif ($month == 3 && $day >= 21 || $month == 4 && $day <= 19) $zodiac = "Овен";
    elseif ($month == 4 && $day >= 20 || $month == 5 && $day <= 20) $zodiac = "Телец";
    elseif ($month == 5 && $day >= 21 || $month == 6 && $day <= 20) $zodiac = "Близнецы";
    elseif ($month == 6 && $day >= 21 || $month == 7 && $day <= 22) $zodiac = "Рак";
    elseif ($month == 7 && $day >= 23 || $month == 8 && $day <= 22) $zodiac = "Лев";
    elseif ($month == 8 && $day >= 23 || $month == 9 && $day <= 22) $zodiac = "Дева";
    elseif ($month == 9 && $day >= 23 || $month == 10 && $day <= 22) $zodiac = "Весы";
    elseif ($month == 10 && $day >= 23 || $month == 11 && $day <= 21) $zodiac = "Скорпион";
    elseif ($month == 11 && $day >= 22 || $month == 12 && $day <= 21) $zodiac = "Стрелец";
    elseif ($month == 12 && $day >= 22 || $month == 1 && $day <= 19) $zodiac = "Козерог";
    else $zodiac = "Неизвестно";
}
?>

<form method="post">
    Введите дату: <input type="text" name="date" placeholder="15.04 или 15/04 или 15 04" required>
    <button type="submit">Узнать знак</button>
</form>

<?php if (isset($zodiac)): ?>
    <p>Знак зодиака: <?= htmlspecialchars($zodiac) ?></p>
<?php endif; ?>