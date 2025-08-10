from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/')
def home():
    return "✅ Hello from Flask!"

@app.route('/test')
def test():
    print("✅ /test was triggered")
    return jsonify({"status": "working"})

if __name__ == '__main__':
    print("🚀 Clean Flask app starting")
    app.run(port=6000)