<?php
// A&H Company - Email Handler
// This PHP script handles sending emails from the contact form to the admin

// Configuration
$adminEmail = "abdallahkop@gmail.com";
$adminPhone = "+20 01040092611";

// Enable error reporting for debugging
error_reporting(E_ALL);
ini_set('display_errors', 1);

// Set headers for CORS and JSON
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

// Only accept POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'success' => false,
        'message' => 'Only POST method is allowed'
    ]);
    exit();
}

// Get JSON input
$jsonInput = file_get_contents('php://input');
$data = json_decode($jsonInput, true);

// Validate input
if (!$data) {
    // Try form data
    $data = [
        'name' => $_POST['name'] ?? '',
        'email' => $_POST['email'] ?? '',
        'phone' => $_POST['phone'] ?? '',
        'service' => $_POST['service'] ?? '',
        'description' => $_POST['description'] ?? '',
        'payment' => $_POST['payment'] ?? 'half'
    ];
}

// Validate required fields
$errors = [];
if (empty($data['name'])) {
    $errors[] = 'Name is required';
}
if (empty($data['email'])) {
    $errors[] = 'Email is required';
} elseif (!filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email format';
}
if (empty($data['phone'])) {
    $errors[] = 'Phone is required';
}

if (!empty($errors)) {
    echo json_encode([
        'success' => false,
        'message' => implode(', ', $errors)
    ]);
    exit();
}

// Sanitize input
$name = htmlspecialchars(strip_tags($data['name']));
$email = filter_var($data['email'], FILTER_SANITIZE_EMAIL);
$phone = htmlspecialchars(strip_tags($data['phone']));
$service = htmlspecialchars(strip_tags($data['service']));
$description = htmlspecialchars(strip_tags($data['description']));
$payment = htmlspecialchars(strip_tags($data['payment']));

// Get payment method text
$paymentText = $payment === 'full' ? 'دفع كامل / Full Payment' : '50% الآن - 50% بعد الانتهاء / 50% Now - 50% After Completion';

// Email subject
$subject = "A&H - New Project Request from $name";

// Email body
$message = "
<!DOCTYPE html>
<html>
<head>
    <meta charset='UTF-8'>
    <style>
        body { font-family: Arial, sans-serif; direction: ltr; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); color: white; padding: 20px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f8fafc; padding: 20px; border: 1px solid #e2e8f0; }
        .field { margin-bottom: 15px; }
        .label { font-weight: bold; color: #1e293b; }
        .value { color: #334155; margin-top: 5px; }
        .footer { background: #1e293b; color: white; padding: 15px; text-align: center; border-radius: 0 0 10px 10px; }
        .btn { display: inline-block; background: #2563eb; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; margin-top: 10px; }
    </style>
</head>
<body>
    <div class='container'>
        <div class='header'>
            <h1>🌐 A&H Company</h1>
            <p>New Project Request</p>
        </div>
        <div class='content'>
            <div class='field'>
                <div class='label'>👤 Name / الاسم:</div>
                <div class='value'>$name</div>
            </div>
            <div class='field'>
                <div class='label'>📧 Email / البريد الإلكتروني:</div>
                <div class='value'>$email</div>
            </div>
            <div class='field'>
                <div class='label'>📱 Phone / رقم الهاتف:</div>
                <div class='value'>$phone</div>
            </div>
            <div class='field'>
                <div class='label'>🛠️ Service / الخدمة:</div>
                <div class='value'>$service</div>
            </div>
            <div class='field'>
                <div class='label'>📝 Project Description / وصف المشروع:</div>
                <div class='value'>$description</div>
            </div>
            <div class='field'>
                <div class='label'>💳 Payment Method / طريقة الدفع:</div>
                <div class='value'>$paymentText</div>
            </div>
        </div>
        <div class='footer'>
            <p>A&H Company - Web Design & Development</p>
            <p>📱 $adminPhone</p>
            <p>✉️ $adminEmail</p>
        </div>
    </div>
</body>
</html>
";

// Additional headers
$headers = "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/html; charset=UTF-8\r\n";
$headers .= "From: A&H Website <noreply@ah-company.com>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Try to send email
$mailSent = @mail($adminEmail, $subject, $message, $headers);

// Also save to file for backup
$leadFile = 'php/leads.txt';
$leadData = date('Y-m-d H:i:s') . " | $name | $email | $phone | $service | $payment\n";
@file_put_contents($leadFile, $leadData, FILE_APPEND);

// Return response
if ($mailSent) {
    // Send confirmation email to client
    $clientSubject = "A&H - We received your request!";
    $clientMessage = "
    <!DOCTYPE html>
    <html>
    <head><meta charset='UTF-8'></head>
    <body>
        <h2>مرحباً $name! 👋</h2>
        <p>شكراً لتواصلك مع A&H Company</p>
        <p>لقد استلمنا طلبك وسنتواصل معك قريباً.</p>
        <hr>
        <p>Hello $name!</p>
        <p>Thank you for contacting A&H Company</p>
        <p>We have received your request and will contact you soon.</p>
        <hr>
        <p>Спасибо за обращение в A&H Company!</p>
        <p>Мы получили вашу заявку и свяжемся с вами в ближайшее время.</p>
    </body>
    </html>
    ";
    
    $clientHeaders = "MIME-Version: 1.0\r\n";
    $clientHeaders .= "Content-Type: text/html; charset=UTF-8\r\n";
    $clientHeaders .= "From: A&H Company <noreply@ah-company.com>\r\n";
    
    @mail($email, $clientSubject, $clientMessage, $clientHeaders);
    
    echo json_encode([
        'success' => true,
        'message' => 'Email sent successfully'
    ]);
} else {
    // Even if mail() fails, save the lead
    echo json_encode([
        'success' => true,
        'message' => 'Request saved (email sending failed, but lead was recorded)'
    ]);
}
