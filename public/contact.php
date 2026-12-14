<?php
// Contact form endpoint for shakildev.com. Accepts JSON {name, email, message, hp_field(honeypot)}.
// Responses: 200 {ok:true} | 422 invalid | 429 rate_limited | 403 foreign origin | 405 not POST | 500 send failed.
declare(strict_types=1);

const TO = 'khan.shakil.1414@gmail.com';
const FROM = 'no-reply@shakildev.com';
const MAX_SENDS = 5;        // per IP
const WINDOW = 600;         // seconds

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function respond(int $status, array $body): never {
    http_response_code($status);
    echo json_encode($body);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, ['ok' => false, 'error' => 'method_not_allowed']);
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $originHost = parse_url($origin, PHP_URL_HOST) ?: '';
    $host = preg_replace('/:\d+$/', '', $_SERVER['HTTP_HOST'] ?? '');
    if (strcasecmp($originHost, $host) !== 0) respond(403, ['ok' => false, 'error' => 'forbidden']);
}

$raw = file_get_contents('php://input', false, null, 0, 20000) ?: '';
$data = json_decode($raw, true);
if (!is_array($data)) respond(422, ['ok' => false, 'error' => 'invalid']);

$name = trim((string)($data['name'] ?? ''));
$email = trim((string)($data['email'] ?? ''));
$message = trim((string)($data['message'] ?? ''));
$honeypot = trim((string)($data['hp_field'] ?? ''));

// Honeypot: bots fill the hidden field. Pretend success, send nothing.
if ($honeypot !== '') respond(200, ['ok' => true]);

$valid = $name !== '' && mb_strlen($name) <= 100 && !preg_match('/[\r\n]/', $name)
    && filter_var($email, FILTER_VALIDATE_EMAIL) && mb_strlen($email) <= 200 && !preg_match('/[\r\n]/', $email)
    && mb_strlen($message) >= 10 && mb_strlen($message) <= 5000;
if (!$valid) respond(422, ['ok' => false, 'error' => 'invalid']);

// File-based rate limit per IP.
$dir = getenv('CONTACT_RL_DIR') ?: sys_get_temp_dir();
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$file = rtrim($dir, '/\\') . DIRECTORY_SEPARATOR . 'shakildev_contact_' . hash('sha256', $ip) . '.json';
$now = time();
$fh = fopen($file, 'c+');
if ($fh === false) respond(500, ['ok' => false, 'error' => 'error']);
flock($fh, LOCK_EX);
$times = json_decode(stream_get_contents($fh) ?: '[]', true);
$times = array_values(array_filter(is_array($times) ? $times : [], fn($t) => is_int($t) && $t > $now - WINDOW));
if (count($times) >= MAX_SENDS) {
    flock($fh, LOCK_UN);
    fclose($fh);
    respond(429, ['ok' => false, 'error' => 'rate_limited']);
}
$times[] = $now;
ftruncate($fh, 0);
rewind($fh);
fwrite($fh, json_encode($times));
flock($fh, LOCK_UN);
fclose($fh);

$subject = 'Portfolio message from ' . $name;
$body = "Name: {$name}\nEmail: {$email}\nIP: {$ip}\n\n{$message}\n";
$headers = implode("\r\n", [
    'From: shakildev.com <' . FROM . '>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: shakildev-contact',
]);

$dryRun = getenv('CONTACT_DRY_RUN');
if ($dryRun) {
    file_put_contents($dryRun, "To: " . TO . "\n{$headers}\nSubject: {$subject}\n\n{$body}\n---\n", FILE_APPEND | LOCK_EX);
    respond(200, ['ok' => true]);
}

$sent = mail(TO, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $headers, '-f' . FROM);
respond($sent ? 200 : 500, $sent ? ['ok' => true] : ['ok' => false, 'error' => 'error']);
