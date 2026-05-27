<?php
/**
 * SISTEMI I MENAXHIMIT TË SHKOLLËS (HERMANN GMEINER)
 * API-ja Qendrore në PHP (Trajton të gjitha kërkesat JSON CRUD)
 * Përshtatur me skemën e re BCNF
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, POST, DELETE, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Trajto kërkesat OPTIONS (preflight requests)
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once 'db.php';
$db = getDatabaseConnection();

$method = $_SERVER['REQUEST_METHOD'];
$action = isset($_GET['action']) ? $_GET['action'] : '';

// Merr të dhënat JSON nga kërkesa POST
$input = json_decode(file_get_contents('php://input'), true);

try {
    if ($method === 'GET') {
        switch ($action) {
            case 'ping':
                echo json_encode(['status' => 'success', 'message' => 'Lidhja me API-në është aktive.']);
                break;

            case 'stats':
                // Merr statistikat kryesore për dashboard-in nga skema e re
                $students_count = $db->query("SELECT COUNT(*) FROM nxenesit")->fetchColumn();
                $teachers_count = $db->query("SELECT COUNT(*) FROM mesuesit")->fetchColumn();
                $classes_count = $db->query("SELECT COUNT(DISTINCT klasa) FROM nxenesit WHERE klasa IS NOT NULL AND klasa != ''")->fetchColumn();
                $subjects_count = $db->query("SELECT COUNT(*) FROM lendet")->fetchColumn();
                $avg_grade = $db->query("SELECT AVG(nota) FROM notat")->fetchColumn();
                
                echo json_encode([
                    'status' => 'success',
                    'stats' => [
                        'nxenesit' => (int)$students_count,
                        'mesuesit' => (int)$teachers_count,
                        'klasat' => (int)$classes_count,
                        'lendet' => (int)$subjects_count,
                        'mesatarja_shkolles' => $avg_grade ? round((float)$avg_grade, 2) : 0
                    ]
                ]);
                break;

            case 'students':
                // Liston nxënësit dhe notën e tyre mesatare
                $sql = "SELECT n.*, 
                        (SELECT ROUND(AVG(nota), 2) FROM notat WHERE nxenesi_id = n.id) as mesatarja
                        FROM nxenesit n
                        ORDER BY n.id DESC";
                $stmt = $db->query($sql);
                $students = $stmt->fetchAll();
                echo json_encode(['status' => 'success', 'data' => $students]);
                break;

            case 'teachers':
                // Liston mësuesit dhe lëndët që ata japin (many-to-many)
                $teachers = $db->query("SELECT * FROM mesuesit ORDER BY id DESC")->fetchAll();
                
                // Për secilin mësues, merr lëndët e lidhura nga tabela mesuesi_lendet
                foreach ($teachers as &$teacher) {
                    $stmt = $db->prepare("SELECT l.id as lenda_id, l.emri_lendes 
                                          FROM lendet l 
                                          JOIN mesuesi_lendet ml ON l.id = ml.lenda_id 
                                          WHERE ml.mesuesi_id = ?");
                    $stmt->execute([$teacher['id']]);
                    $teacher['lendet'] = $stmt->fetchAll();
                }
                echo json_encode(['status' => 'success', 'data' => $teachers]);
                break;

            case 'subjects':
                $subjects = $db->query("SELECT * FROM lendet ORDER BY id DESC")->fetchAll();
                echo json_encode(['status' => 'success', 'data' => $subjects]);
                break;

            case 'classes':
                // Derivon klasat dinamike nga tabela e nxenesve
                $sql = "SELECT klasa as EmriKlasa, 'Klasa' as Niveli, '2025-2026' as VitiShkollor, COUNT(id) as NumriNxenesve 
                        FROM nxenesit 
                        WHERE klasa IS NOT NULL AND klasa != '' 
                        GROUP BY klasa 
                        ORDER BY klasa ASC";
                $classes = $db->query($sql)->fetchAll();
                echo json_encode(['status' => 'success', 'data' => $classes]);
                break;

            case 'grades':
                // Merr të gjitha notat me detaje nxënësi, lënde dhe mësuesi
                $sql = "SELECT nt.*, 
                               n.emri as EmriNxenesi, n.mbiemri as MbiemriNxenesi, 
                               l.emri_lendes as EmriLenda, 
                               m.emri as EmriMesuesi, m.mbiemri as MbiemriMesuesi,
                               n.klasa as EmriKlasa
                        FROM notat nt
                        JOIN nxenesit n ON nt.nxenesi_id = n.id
                        JOIN lendet l ON nt.lenda_id = l.id
                        LEFT JOIN mesuesit m ON nt.mesuesi_id = m.id
                        ORDER BY nt.id DESC";
                $grades = $db->query($sql)->fetchAll();
                echo json_encode(['status' => 'success', 'data' => $grades]);
                break;

            default:
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Veprim i panjohur (Action invalid).']);
        }
    } 
    elseif ($method === 'POST') {
        switch ($action) {
            case 'add_student':
                // Validimi i fushave
                if (empty($input['emri']) || empty($input['mbiemri'])) {
                    throw new Exception("Emri dhe Mbiemri janë të detyrueshme!");
                }
                
                $id = isset($input['id']) ? (int)$input['id'] : 0;
                
                if ($id > 0) {
                    // Update
                    $stmt = $db->prepare("UPDATE nxenesit SET emri = ?, mbiemri = ?, data_lindjes = ?, email = ?, telefon = ?, klasa = ? WHERE id = ?");
                    $stmt->execute([
                        $input['emri'], 
                        $input['mbiemri'], 
                        $input['data_lindjes'] ?: null, 
                        $input['email'] ?: null, 
                        $input['telefon'] ?: null, 
                        $input['klasa'] ?: null, 
                        $id
                    ]);
                    echo json_encode(['status' => 'success', 'message' => 'Nxënësi u përditësua me sukses.']);
                } else {
                    // Insert
                    $stmt = $db->prepare("INSERT INTO nxenesit (emri, mbiemri, data_lindjes, email, telefon, klasa) VALUES (?, ?, ?, ?, ?, ?)");
                    $stmt->execute([
                        $input['emri'], 
                        $input['mbiemri'], 
                        $input['data_lindjes'] ?: null, 
                        $input['email'] ?: null, 
                        $input['telefon'] ?: null, 
                        $input['klasa'] ?: null
                    ]);
                    echo json_encode(['status' => 'success', 'message' => 'Nxënësi u shtua me sukses.', 'id' => $db->lastInsertId()]);
                }
                break;

            case 'add_teacher':
                if (empty($input['emri']) || empty($input['mbiemri']) || empty($input['email'])) {
                    throw new Exception("Emri, Mbiemri dhe Email i mësuesit janë të detyrueshëm!");
                }
                
                $id = isset($input['id']) ? (int)$input['id'] : 0;
                
                if ($id > 0) {
                    // Update
                    $stmt = $db->prepare("UPDATE mesuesit SET emri = ?, mbiemri = ?, email = ?, telefon = ? WHERE id = ?");
                    $stmt->execute([$input['emri'], $input['mbiemri'], $input['email'], $input['telefon'] ?: null, $id]);
                    
                    // Përditëso lidhjet e lëndëve (Many-to-Many)
                    $db->prepare("DELETE FROM mesuesi_lendet WHERE mesuesi_id = ?")->execute([$id]);
                    if (!empty($input['lendet']) && is_array($input['lendet'])) {
                        $ins = $db->prepare("INSERT INTO mesuesi_lendet (mesuesi_id, lenda_id) VALUES (?, ?)");
                        foreach ($input['lendet'] as $lendaId) {
                            $ins->execute([$id, $lendaId]);
                        }
                    }
                    echo json_encode(['status' => 'success', 'message' => 'Të dhënat e mësuesit u përditësuan.']);
                } else {
                    // Insert
                    $stmt = $db->prepare("INSERT INTO mesuesit (emri, mbiemri, email, telefon) VALUES (?, ?, ?, ?)");
                    $stmt->execute([$input['emri'], $input['mbiemri'], $input['email'], $input['telefon'] ?: null]);
                    $new_id = $db->lastInsertId();
                    
                    // Shto lidhjet e lëndëve (Many-to-Many)
                    if (!empty($input['lendet']) && is_array($input['lendet'])) {
                        $ins = $db->prepare("INSERT INTO mesuesi_lendet (mesuesi_id, lenda_id) VALUES (?, ?)");
                        foreach ($input['lendet'] as $lendaId) {
                            $ins->execute([$new_id, $lendaId]);
                        }
                    }
                    echo json_encode(['status' => 'success', 'message' => 'Mësuesi u shtua me sukses.', 'id' => $new_id]);
                }
                break;

            case 'add_class':
                // Klasat krijohen duke caktuar vlerën `klasa` te studentët. Kjo thirrje kthehet si sukses informues.
                echo json_encode(['status' => 'success', 'message' => 'Klasat krijohen dhe listohen automatikisht kur regjistroni një nxënës me atë klasë!']);
                break;

            case 'add_subject':
                if (empty($input['emri_lendes']) || empty($input['kreditet'])) {
                    throw new Exception("Emri i lëndës dhe Kreditë janë të detyrueshme!");
                }
                
                $stmt = $db->prepare("INSERT INTO lendet (emri_lendes, pershkrimi, kreditet) VALUES (?, ?, ?)");
                $stmt->execute([$input['emri_lendes'], $input['pershkrimi'] ?: null, (int)$input['kreditet']]);
                echo json_encode(['status' => 'success', 'message' => 'Lënda u shtua me sukses.', 'id' => $db->lastInsertId()]);
                break;

            case 'add_grade':
                if (empty($input['nxenesi_id']) || empty($input['lenda_id']) || empty($input['mesuesi_id']) || !isset($input['nota']) || empty($input['data_dhënies']) || empty($input['lloji'])) {
                    throw new Exception("Të gjitha fushat e notimit janë të detyrueshme!");
                }
                
                $nota = (float)$input['nota'];
                if ($nota < 1.0 || $nota > 10.0) {
                    throw new Exception("Nota duhet të jetë midis vlerave 1.0 dhe 10.0!");
                }
                
                $stmt = $db->prepare("INSERT INTO notat (nxenesi_id, lenda_id, mesuesi_id, nota, lloji, data_dhënies) VALUES (?, ?, ?, ?, ?, ?)");
                $stmt->execute([
                    (int)$input['nxenesi_id'],
                    (int)$input['lenda_id'],
                    (int)$input['mesuesi_id'],
                    $nota,
                    $input['lloji'],
                    $input['data_dhënies']
                ]);
                echo json_encode(['status' => 'success', 'message' => 'Nota u regjistrua me sukses.', 'id' => $db->lastInsertId()]);
                break;

            default:
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Veprim i panjohur (Action invalid).']);
        }
    } 
    elseif ($method === 'DELETE') {
        $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

        switch ($action) {
            case 'delete_student':
                if ($id <= 0) throw new Exception("ID e pavlefshme!");
                $stmt = $db->prepare("DELETE FROM nxenesit WHERE id = ?");
                $stmt->execute([$id]);
                echo json_encode(['status' => 'success', 'message' => 'Nxënësi u fshi me sukses.']);
                break;

            case 'delete_teacher':
                if ($id <= 0) throw new Exception("ID e pavlefshme!");
                $stmt = $db->prepare("DELETE FROM mesuesit WHERE id = ?");
                $stmt->execute([$id]);
                echo json_encode(['status' => 'success', 'message' => 'Mësuesi u fshi me sukses.']);
                break;

            case 'delete_class':
                // Pasi klasat janë fusha të thjeshta tek nxënësit, fshirja e klasës i bën ata pa klasë (Vendos NULL)
                $class_name = isset($_GET['class_name']) ? $_GET['class_name'] : '';
                if (empty($class_name)) {
                    $class_name = isset($_GET['id']) ? $_GET['id'] : '';
                }
                if (empty($class_name)) {
                    throw new Exception("Emri i klasës është i detyrueshëm!");
                }
                $stmt = $db->prepare("UPDATE nxenesit SET klasa = NULL WHERE klasa = ?");
                $stmt->execute([$class_name]);
                echo json_encode(['status' => 'success', 'message' => 'Klasa u fshi me sukses.']);
                break;

            case 'delete_subject':
                if ($id <= 0) throw new Exception("ID e pavlefshme!");
                $stmt = $db->prepare("DELETE FROM lendet WHERE id = ?");
                $stmt->execute([$id]);
                echo json_encode(['status' => 'success', 'message' => 'Lënda u fshi me sukses.']);
                break;

            case 'delete_grade':
                if ($id <= 0) throw new Exception("ID e pavlefshme!");
                $stmt = $db->prepare("DELETE FROM notat WHERE id = ?");
                $stmt->execute([$id]);
                echo json_encode(['status' => 'success', 'message' => 'Nota u fshi me sukses.']);
                break;

            default:
                http_response_code(400);
                echo json_encode(['status' => 'error', 'message' => 'Veprim i panjohur (Action invalid).']);
        }
    }
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        'status' => 'error',
        'message' => $e->getMessage()
    ]);
}
?>
