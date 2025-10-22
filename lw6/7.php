<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $input = $_POST['expression'];
    $stack = [];
    
    foreach (explode(' ', $input) as $token) {
        if (is_numeric($token)) {
            array_push($stack, $token);
        } else {
            $b = array_pop($stack);
            $a = array_pop($stack);
            
            if ($token == '+') array_push($stack, $a + $b);
            elseif ($token == '-') array_push($stack, $a - $b);
            elseif ($token == '*') array_push($stack, $a * $b);
        }
    }
    
    $result = array_pop($stack);
}
?>

<form method="post">
    Введите выражение (например: 8 9 + 1 7 - *):<br>
    <input type="text" name="expression" required>
    <button type="submit">=</button>
</form>

<?php if (isset($result)): ?>
    <h2>Результат: <?= $result ?></h2>
<?php endif; ?>