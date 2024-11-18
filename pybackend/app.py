from flask import Flask,request,jsonify # type: ignore
from flask_cors import CORS
import pandas as pd
from NaiveBayesClass import NaiveBayesClass

app = Flask(__name__)
CORS(app)

@app.route("/calcsentiment", methods=["POST"])
def calcsentiment():
    nb = NaiveBayesClass()
    data = request.json
    sentence = data["sentence"] # type: ignore
    sentiment = nb.calculateSentiment(sentence)
    # sentiment = nb.trainModel()
    return jsonify({"sentiment":sentiment})
    # return jsonify({"sentiment":"positive"})

if __name__ == "__main__":
    print("running in porrt 8001")
    app.run(debug=True, port=8001)