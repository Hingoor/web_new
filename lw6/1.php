<?php
if (isset($_POST['year'])) {
    $year = (int)$_POST['year'];
    
    if ($year % 4 != 0) {
        $result = "NO";
    } elseif ($year % 100 != 0) {
        $result = "YES";
    } elseif ($year % 400 == 0) {
        $result = "YES";
    } else {
        $result = "NO";
    }
}
?>

<form method="post">
    Введите год: <input type="number" name="year" required>
    <button type="submit">Проверить</button>
</form>

<?php if (isset($result)): ?>
    Результат: <?= htmlspecialchars($result) ?>
<?php endif; ?>