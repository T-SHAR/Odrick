import csv
import os
from datetime import datetime
from flask import Flask, jsonify, request, send_from_directory


BASE_DIR = os.path.dirname(os.path.abspath(__file__))
PROJECT_ROOT = os.path.abspath(os.path.join(BASE_DIR, '..'))
MESSAGES_FILE = os.path.join(BASE_DIR, 'messages.csv')


app = Flask(
    __name__,
    static_folder=PROJECT_ROOT,
    static_url_path='/'
)


@app.get('/')
def root():
    return send_from_directory(PROJECT_ROOT, 'index.html')


@app.post('/api/contact')
def contact():
    data = request.get_json(silent=True) or {}
    name = (data.get('name') or '').strip()
    email = (data.get('email') or '').strip()
    phone = (data.get('phone') or '').strip()
    message = (data.get('message') or '').strip()

    if not name or not email or not message:
        return jsonify({ 'error': 'Name, email, and message are required.' }), 400

    os.makedirs(os.path.dirname(MESSAGES_FILE), exist_ok=True)
    is_new = not os.path.exists(MESSAGES_FILE)
    with open(MESSAGES_FILE, 'a', newline='', encoding='utf-8') as f:
        writer = csv.writer(f)
        if is_new:
            writer.writerow(['timestamp', 'name', 'email', 'phone', 'message'])
        writer.writerow([datetime.utcnow().isoformat(), name, email, phone, message])

    return jsonify({ 'ok': True })


if __name__ == '__main__':
    port = int(os.environ.get('PORT', '5000'))
    app.run(host='127.0.0.1', port=port, debug=True)


