from flask import Flask,request,jsonify # type: ignore
from flask_cors import CORS
import pandas as pd
import string
# from NaiveBayesClass import NaiveBayesClass

app = Flask(__name__)
CORS(app)

@app.route("/calcsentiment", methods=["POST"])
def calcsentiment():
    # nb = NaiveBayesClass()
    data = request.json
    sentence = data["sentence"] # type: ignore
    if(sentence.strip() == ""):
        return jsonify({"sentiment":"neutral"})
    if all(char in string.punctuation + string.digits for char in sentence):
        return jsonify({"sentiment":"neutral"})


    # sentiment = nb.calculateSentiment(sentence)
    # sentiment = nb.trainModel()
    # return jsonify({"sentiment":"neutral"})
    return jsonify({"sentiment":"negative"})

if __name__ == "__main__":
    print("running in porrt 8001")
    app.run(debug=True, port=8001)