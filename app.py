
from flask import Flask, jsonify

app = Flask(__name__)

@app.route("/")
def home():
    return jsonify({
        "message": "Welcome to CampusFind! 🎒💖",
        "status": "Backend is ready!"
    })

if __name__ == "__main__":
    app.run(debug=True)
