<?php
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $start = $_POST['start'];
    $end = $_POST['end'];
    $luckyTickets = [];
    
    for ($num = $start; $num <= $end; $num++) {
        // Добавляем ведущие нули, если номер короче 6 цифр
        $numStr = str_pad($num, 6, '0', STR_PAD_LEFT);
        
        // Проверяем что номер ровно 6 цифр
        if (strlen($numStr) == 6) {
            // Суммируем первые 3 цифры
            $sum1 = $numStr[0] + $numStr[1] + $numStr[2];
            // Суммируем последние 3 цифры
            $sum2 = $numStr[3] + $numStr[4] + $numStr[5];
            
            // Если суммы равны - билет счастливый
            if ($sum1 == $sum2) {
                $luckyTickets[] = $numStr;
            }
        }
    }
}
?>

<form method="post">
    Начальный номер: <input type="text" name="start" placeholder="111111" required><br>
    Конечный номер: <input type="text" name="end" placeholder="123321" required><br>
    <button type="submit">Найти счастливые билеты</button>
</form>

<?php if (isset($luckyTickets)): ?>
    <h3>Найденные счастливые билеты:</h3>
    <?php if (!empty($luckyTickets)): ?>
        <?php foreach ($luckyTickets as $ticket): ?>
            <?= htmlspecialchars($ticket) ?><br>
        <?php endforeach; ?>
    <?php else: ?>
        <p>В этом диапазоне нет счастливых билетов</p>
    <?php endif; ?>
<?php endif; ?>