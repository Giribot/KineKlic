<?php
/**
 * GILDAS – migration MySQL (v5.x) → fichier gsaisie.json (version locale HTML/JSON)
 * Environnement : PHP 8.1+ avec pdo_mysql (XAMPP, WAMP, Laragon…).
 * Usage : copier ce fichier dans l'ANCIEN dossier htdocs\GILDAS (celui qui contient config.php),
 *         ouvrir http://localhost/GILDAS/mysql_vers_json.php : le navigateur télécharge gsaisie.json.
 *         Copier ensuite gsaisie.json dans le dossier GILDAS de la clé USB (remplace le fichier de démonstration).
 * ?modeles=1 : n'exporte que les référentiels et les modèles (base neuve, sans kiné ni patient).
 */
declare(strict_types=1);
$cfg = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php'
     : ['dsn' => 'mysql:host=127.0.0.1;port=3306;dbname=GSAISIE;charset=utf8mb4', 'user' => 'root', 'pass' => ''];
$pdo = new PDO($cfg['dsn'], $cfg['user'], $cfg['pass'], [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC]);
$db = $pdo->query('SELECT DATABASE()')->fetchColumn();
$tables = ['type_item', 'profession', 'modele', 'modele_profession', 'paragraphe', 'item', 'item_parametre', 'item_option', 'score_question', 'score_option',
           'score_sous_total', 'score_sous_total_question', 'kine', 'patient', 'formulaire', 'reponse', 'reponse_option',
           'reponse_score', 'formulaire_lateralite'];
$vides = !empty($_GET['modeles']) ? ['kine', 'patient', 'formulaire', 'reponse', 'reponse_option', 'reponse_score', 'formulaire_lateralite'] : [];
$out = ['format' => 'GILDAS', 'version' => 0, 'cree_le' => date('Y-m-d H:i:s'), 'source' => 'MySQL ' . $db, 'tables' => []];
foreach ($tables as $t) {
    $types = [];
    $st = $pdo->prepare('SELECT column_name, data_type FROM information_schema.columns WHERE table_schema=? AND table_name=?');
    $st->execute([$db, $t]);
    foreach ($st->fetchAll() as $c) $types[$c['column_name'] ?? $c['COLUMN_NAME']] = $c['data_type'] ?? $c['DATA_TYPE'];
    if (!$types) { $out['tables'][$t] = []; continue; }   // table absente (base antérieure à v5.4) : créée par la page à l'ouverture
    $rows = in_array($t, $vides, true) ? [] : $pdo->query("SELECT * FROM `$t`")->fetchAll();
    foreach ($rows as &$r) foreach ($r as $k => $v) {
        if ($v === null) continue;
        $ty = $types[$k] ?? '';
        if (in_array($ty, ['int', 'tinyint', 'smallint', 'mediumint', 'bigint'], true)) $r[$k] = (int)$v;
        elseif (in_array($ty, ['decimal', 'float', 'double'], true)) $r[$k] = (float)$v;
        else $r[$k] = (string)$v;
    }
    unset($r);
    $out['tables'][$t] = $rows;
}
$out['version'] = isset($types) && $pdo->query("SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA=DATABASE() AND TABLE_NAME='profession'")->fetchColumn() ? 2 : 1;   // 2 = base v5.4 (professions, modèle propre à chaque bilan)
header('Content-Type: application/json; charset=utf-8');
header('Content-Disposition: attachment; filename="gsaisie.json"');
echo json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_PRESERVE_ZERO_FRACTION);
