# A&H Company - Python Email Handler
# This Python script handles sending emails from the contact form
# Run with: python python/email_handler.py

import smtplib
import json
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime
import hashlib

# Configuration
ADMIN_EMAIL = "abdallahkop@gmail.com"
ADMIN_PHONE = "+20 01040092611"
SMTP_SERVER = "smtp.gmail.com"
SMTP_PORT = 587
SMTP_USERNAME = "abdallahkop@gmail.com"
SMTP_PASSWORD = "your_app_password_here"  # Replace with Gmail App Password

# Note: To use Gmail SMTP, you need to:
# 1. Enable 2-Factor Authentication on your Google account
# 2. Generate an App Password at: https://myaccount.google.com/apppasswords
# 3. Use that App Password instead of your regular password


def send_email(name, email, phone, service, description, payment):
    """
    Send email notification about new project request
    
    Args:
        name: Client name
        email: Client email
        phone: Client phone
        service: Type of service requested
        description: Project description
        payment: Payment method (half or full)
    """
    try:
        # Create message
        msg = MIMEMultipart('html')
        msg['From'] = f"A&H Website <{SMTP_USERNAME}>"
        msg['To'] = ADMIN_EMAIL
        msg['Subject'] = f"A&H - New Project Request from {name}"
        
        # Payment method text
        payment_text = "50% Now - 50% After Completion" if payment == "half" else "Full Payment"
        
        # Email body
        body = f"""
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset="UTF-8">
            <style>
                body {{ font-family: Arial, sans-serif; direction: ltr; }}
                .container {{ max-width: 600px; margin: 0 auto; padding: 20px; }}
                .header {{ background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); 
                           color: white; padding: 20px; text-align: center; 
                           border-radius: 10px 10px 0 0; }}
                .content {{ background: #f8fafc; padding: 20px; border: 1px solid #e2e8f0; }}
                .field {{ margin-bottom: 15px; }}
                .label {{ font-weight: bold; color: #1e293b; }}
                .value {{ color: #334155; margin-top: 5px; }}
                .footer {{ background: #1e293b; color: white; padding: 15px; 
                          text-align: center; border-radius: 0 0 10px 10px; }}
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🌐 A&H Company</h1>
                    <p>New Project Request</p>
                    <p>{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}</p>
                </div>
                <div class="content">
                    <div class="field">
                        <div class="label">👤 Name / الاسم:</div>
                        <div class="value">{name}</div>
                    </div>
                    <div class="field">
                        <div class="label">📧 Email / البريد الإلكتروني:</div>
                        <div class="value">{email}</div>
                    </div>
                    <div class="field">
                        <div class="label">📱 Phone / رقم الهاتف:</div>
                        <div class="value">{phone}</div>
                    </div>
                    <div class="field">
                        <div class="label">🛠️ Service / الخدمة:</div>
                        <div class="value">{service}</div>
                    </div>
                    <div class="field">
                        <div class="label">📝 Project Description / وصف المشروع:</div>
                        <div class="value">{description}</div>
                    </div>
                    <div class="field">
                        <div class="label">💳 Payment Method / طريقة الدفع:</div>
                        <div class="value">{payment_text}</div>
                    </div>
                </div>
                <div class="footer">
                    <p>A&H Company - Web Design & Development</p>
                    <p>📱 {ADMIN_PHONE}</p>
                    <p>✉️ {ADMIN_EMAIL}</p>
                </div>
            </div>
        </body>
        </html>
        """
        
        msg.attach(MIMEText(body, 'html'))
        
        # Connect to SMTP server and send
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SMTP_USERNAME, SMTP_PASSWORD)
        server.send_message(msg)
        server.quit()
        
        print(f"✓ Email sent successfully to {ADMIN_EMAIL}")
        
        # Send confirmation to client
        send_confirmation_email(name, email)
        
        return True
        
    except Exception as e:
        print(f"✗ Error sending email: {e}")
        # Save lead to file anyway
        save_lead_to_file(name, email, phone, service, description, payment)
        return False


def send_confirmation_email(name, client_email):
    """
    Send confirmation email to the client
    """
    try:
        msg = MIMEMultipart('html')
        msg['From'] = f"A&H Company <{SMTP_USERNAME}>"
        msg['To'] = client_email
        msg['Subject'] = "A&H - We received your request!"
        
        body = """
        <!DOCTYPE html>
        <html>
        <head><meta charset="UTF-8"></head>
        <body style="font-family: Arial, sans-serif; direction: ltr;">
            <div style="max-width: 600px; margin: 0 auto; padding: 20px;">
                <div style="background: linear-gradient(135deg, #2563eb 0%, #7c3aed 100%); 
                            color: white; padding: 20px; text-align: center; 
                            border-radius: 10px 10px 0 0;">
                    <h1>🌐 A&H Company</h1>
                </div>
                <div style="background: #f8fafc; padding: 20px; border: 1px solid #e2e8f0;">
                    <h2>مرحباً {}! 👋</h2>
                    <p>شكراً لتواصلك مع A&H Company</p>
                    <p>لقد استلمنا طلبك وفريقنا سيراجعه قريباً.</p>
                    <p>سنقوم بالتواصل معك خلال 24 ساعة.</p>
                    <hr>
                    <h2>Hello {}!</h2>
                    <p>Thank you for contacting A&H Company</p>
                    <p>We have received your request and our team will review it soon.</p>
                    <p>We will contact you within 24 hours.</p>
                    <hr>
                    <h2>Привет {}!</h2>
                    <p>Спасибо за обращение в A&H Company!</p>
                    <p>Мы получили вашу заявку, и наша команда скоро ее рассмотрит.</p>
                    <p>Мы свяжемся с вами в течение 24 часов.</p>
                </div>
                <div style="background: #1e293b; color: white; padding: 15px; 
                            text-align: center; border-radius: 0 0 10px 10px;">
                    <p>A&H Company - Web Design & Development</p>
                    <p>📱 {}</p>
                </div>
            </div>
        </body>
        </html>
        """.format(name, name, name, ADMIN_PHONE)
        
        msg.attach(MIMEText(body, 'html'))
        
        server = smtplib.SMTP(SMTP_SERVER, SMTP_PORT)
        server.starttls()
        server.login(SMTP_USERNAME, SMTP_PASSWORD)
        server.send_message(msg)
        server.quit()
        
        print(f"✓ Confirmation email sent to {client_email}")
        
    except Exception as e:
        print(f"✗ Error sending confirmation: {e}")


def save_lead_to_file(name, email, phone, service, description, payment):
    """
    Save lead to a text file for backup
    """
    try:
        filename = "php/leads.txt"
        timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        lead_data = f"{timestamp} | {name} | {email} | {phone} | {service} | {payment}\n"
        
        with open(filename, 'a', encoding='utf-8') as f:
            f.write(lead_data)
        
        print(f"✓ Lead saved to {filename}")
        
    except Exception as e:
        print(f"✗ Error saving lead: {e}")


def save_lead_json(data):
    """
    Save lead to JSON file
    """
    try:
        filename = "php/leads.json"
        
        # Load existing leads
        leads = []
        if os.path.exists(filename):
            with open(filename, 'r', encoding='utf-8') as f:
                leads = json.load(f)
        
        # Add new lead
        data['timestamp'] = datetime.now().isoformat()
        data['id'] = hashlib.md5(str(datetime.now()).encode()).hexdigest()[:8]
        leads.append(data)
        
        # Save back
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(leads, f, indent=2, ensure_ascii=False)
        
        print(f"✓ Lead saved to {filename}")
        return True
        
    except Exception as e:
        print(f"✗ Error saving JSON lead: {e}")
        return False


def handle_request(request_data):
    """
    Main handler for incoming requests
    """
    # Validate required fields
    required = ['name', 'email', 'phone']
    for field in required:
        if not request_data.get(field):
            return {
                'success': False,
                'message': f'{field} is required'
            }
    
    # Extract data
    name = request_data.get('name')
    email = request_data.get('email')
    phone = request_data.get('phone')
    service = request_data.get('service', 'Not specified')
    description = request_data.get('description', '')
    payment = request_data.get('payment', 'half')
    
    # Send email
    email_sent = send_email(name, email, phone, service, description, payment)
    
    # Save to JSON
    save_lead_json(request_data)
    
    return {
        'success': True,
        'message': 'Request submitted successfully'
    }


if __name__ == "__main__":
    # Example usage - test with sample data
    test_data = {
        'name': 'Test User',
        'email': 'test@example.com',
        'phone': '+20 01000000000',
        'service': 'Web Design',
        'description': 'Test project description',
        'payment': 'half'
    }
    
    print("A&H Company - Email Handler")
    print("=" * 30)
    result = handle_request(test_data)
    print(f"Result: {result}")
