<?php
$words = ['Ноль', 'Один', 'Два', 'Три', 'Четыре', 'Пять', 'Шесть', 'Семь', 'Восемь', 'Девять'];

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $digit = (int)$_POST['digit'];
    if ($digit >= 0 && $digit <= 9) {
        $result = $words[$digit];
    } else {
        $result = 'Ошибка! Введите цифру от 0 до 9';
    }
}
?>

<form method="post">
    Введите цифру (0-9): 
    <input type="number" name="digit" min="0" max="9" required>
    <button type="submit">Перевести</button>
</form>

<?php if (isset($result)): ?>
    <p>Результат: <?= $result ?></p>
<?php endif; ?>