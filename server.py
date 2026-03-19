"""
EduGhana – Flask Backend
Serves the PWA and provides a lightweight API for lesson/quiz sync.
SQLite database for persistence on the server side.

Run:
    pip install flask flask-cors
    python server.py

Access: http://localhost:5000
"""

from flask import Flask, jsonify, request, send_from_directory
from flask_cors import CORS
import sqlite3, json, os, datetime

app = Flask(__name__, static_folder='.')
CORS(app)

DB_PATH = 'edughana.db'

# ─── Database setup ───────────────────────────────────────

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    with get_db() as db:
        db.execute('''
            CREATE TABLE IF NOT EXISTS lessons (
                id TEXT PRIMARY KEY,
                subject TEXT NOT NULL,
                grade TEXT NOT NULL,
                title TEXT NOT NULL,
                description TEXT,
                content TEXT NOT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        db.execute('''
            CREATE TABLE IF NOT EXISTS quizzes (
                id TEXT PRIMARY KEY,
                subject TEXT NOT NULL,
                title TEXT NOT NULL,
                questions TEXT NOT NULL,
                created_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        db.execute('''
            CREATE TABLE IF NOT EXISTS quiz_results (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                quiz_id TEXT NOT NULL,
                student_id TEXT,
                score INTEGER,
                total INTEGER,
                pct INTEGER,
                recorded_at TEXT DEFAULT CURRENT_TIMESTAMP
            )
        ''')
        db.commit()
    print('[EduGhana] Database initialised ✓')

# ─── Routes: Static PWA ───────────────────────────────────

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:filename>')
def static_files(filename):
    return send_from_directory('.', filename)

# ─── API: Lessons ─────────────────────────────────────────

@app.route('/api/lessons', methods=['GET'])
def get_lessons():
    subject = request.args.get('subject')
    with get_db() as db:
        if subject:
            rows = db.execute('SELECT * FROM lessons WHERE subject=? ORDER BY created_at DESC', (subject,)).fetchall()
        else:
            rows = db.execute('SELECT * FROM lessons ORDER BY created_at DESC').fetchall()
    return jsonify([dict(r) for r in rows])

@app.route('/api/lessons', methods=['POST'])
def create_lesson():
    data = request.get_json()
    required = ['id', 'subject', 'grade', 'title', 'content']
    if not all(k in data for k in required):
        return jsonify({'error': 'Missing required fields'}), 400
    with get_db() as db:
        db.execute(
            'INSERT OR REPLACE INTO lessons (id, subject, grade, title, description, content) VALUES (?,?,?,?,?,?)',
            (data['id'], data['subject'], data['grade'], data['title'], data.get('desc',''), data['content'])
        )
        db.commit()
    return jsonify({'status': 'ok', 'id': data['id']}), 201

@app.route('/api/lessons/<lesson_id>', methods=['DELETE'])
def delete_lesson(lesson_id):
    with get_db() as db:
        db.execute('DELETE FROM lessons WHERE id=?', (lesson_id,))
        db.commit()
    return jsonify({'status': 'deleted'})

# ─── API: Quizzes ─────────────────────────────────────────

@app.route('/api/quizzes', methods=['GET'])
def get_quizzes():
    with get_db() as db:
        rows = db.execute('SELECT * FROM quizzes ORDER BY created_at DESC').fetchall()
    result = []
    for r in rows:
        q = dict(r)
        q['questions'] = json.loads(q['questions'])
        result.append(q)
    return jsonify(result)

@app.route('/api/quizzes', methods=['POST'])
def create_quiz():
    data = request.get_json()
    if not all(k in data for k in ['id', 'subject', 'title', 'questions']):
        return jsonify({'error': 'Missing required fields'}), 400
    with get_db() as db:
        db.execute(
            'INSERT OR REPLACE INTO quizzes (id, subject, title, questions) VALUES (?,?,?,?)',
            (data['id'], data['subject'], data['title'], json.dumps(data['questions']))
        )
        db.commit()
    return jsonify({'status': 'ok', 'id': data['id']}), 201

# ─── API: Quiz Results ────────────────────────────────────

@app.route('/api/results', methods=['POST'])
def save_result():
    data = request.get_json()
    with get_db() as db:
        db.execute(
            'INSERT INTO quiz_results (quiz_id, student_id, score, total, pct) VALUES (?,?,?,?,?)',
            (data.get('quizId'), data.get('studentId','anonymous'), data.get('score',0), data.get('total',0), data.get('pct',0))
        )
        db.commit()
    return jsonify({'status': 'saved'}), 201

@app.route('/api/results/summary', methods=['GET'])
def results_summary():
    with get_db() as db:
        rows = db.execute('''
            SELECT q.title, AVG(r.pct) as avg_pct, COUNT(*) as attempts
            FROM quiz_results r
            JOIN quizzes q ON r.quiz_id = q.id
            GROUP BY r.quiz_id
        ''').fetchall()
    return jsonify([dict(r) for r in rows])

# ─── Entry point ──────────────────────────────────────────

if __name__ == '__main__':
    init_db()
    port = int(os.environ.get('PORT', 5000))
    print(f'\n🎓 EduGhana server running at http://localhost:{port}\n')
    app.run(debug=True, host='0.0.0.0', port=port)
