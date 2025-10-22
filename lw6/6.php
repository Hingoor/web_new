<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $n = (int)$_POST['number'];
    
    // Рекурсивное вычисление факториала
    function fact($x) {
        if ($x <= 1) return 1;
        return $x * fact($x - 1);
    }
    
    if ($n >= 0) {
        $result = fact($n);
    } else {
        $error = "Факториал отрицательного числа не определен";
    }
}
?>

<form method="post">
    Введите число: <input type="number" name="number" min="0" required>
    <button type="submit">Вычислить</button>
</form>

<?php if (isset($result)): ?>
    <p>Факториал числа <?= $n ?> равен <?= $result ?></p>
<?php elseif (isset($error)): ?>
    <p style="color:red"><?= $error ?></p>
<?php endif; ?>