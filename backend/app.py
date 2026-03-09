from flask import Flask, jsonify

app = Flask(__name__)

products = [
    {"id":1,"name":"Laptop"},
    {"id":2,"name":"Phone"},
    {"id":3,"name":"Tablet"}
]

@app.route("/products", methods=["GET"])
def get_products():
    return jsonify(products)

@app.route("/")
def home():
    return "Backend running"
