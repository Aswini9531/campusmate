import os
import sqlite3
import secrets

from flask import Flask, request, jsonify
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", secrets.token_hex(32))


def get_db():
    conn = sqlite3.connect("campusfind.db")
    conn.row_factory = sqlite3.Row
    return conn


def create_tables():
    with get_db() as conn:
        conn.execute("""
            CREATE TABLE IF NOT EXISTS students (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL
            )
        """)


create_tables()


@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to CampusFind! 🎒💖"
    })


@app.route("/api/register", methods=["POST"])
def register():
    data = request.get_json(silent=True) or {}

    name = str(data.get("name", "")).strip()
    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    if not name or not email or len(password) < 8:
        return jsonify({
            "error": "Please enter valid details."
        }), 400

    try:
        with get_db() as conn:
            conn.execute(
                "INSERT INTO students(name,email,password) VALUES(?,?,?)",
                (name, email, generate_password_hash(password))
            )

        return jsonify({
            "message": "Registration successful! 🎉"
        })

    except sqlite3.IntegrityError:
        return jsonify({
            "error": "Email already registered!"
        }), 409


@app.route("/api/login", methods=["POST"])
def login():
    data = request.get_json(silent=True) or {}

    email = str(data.get("email", "")).strip().lower()
    password = str(data.get("password", ""))

    with get_db() as conn:
        student = conn.execute(
            "SELECT * FROM students WHERE email=?",
            (email,)
        ).fetchone()

    if student and check_password_hash(student["password"], password):
        return jsonify({
            "message": "Login successful! 💖",
            "name": student["name"]
        })

    return jsonify({
        "error": "Incorrect email or password."
    }), 401


if __name__ == "__main__":
    app.run(debug=True)
