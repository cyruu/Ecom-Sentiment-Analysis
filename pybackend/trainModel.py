import numpy as np
from DataClass import DataClass
from NaiveBayesClass import NaiveBayesClass
from TfIdfClass import TfIdfClass
from TrainModelClass import TrainModelClass
import pandas as pd
dc = DataClass()
nb = NaiveBayesClass()
trainModel = TrainModelClass()
tfidf = TfIdfClass()

sentences = [
    "i love food",
    "great service",

]

# df = pd.read_csv("1.csv")
# sentences = df["review"].to_numpy()
# label = df["label"].to_numpy()

# 1. train preprocess sentences
# 2. train create vocabulary
# 3. train TF Matrix
# 4. train IDF Matrix
# 5. train TF-IDF Matrix

trainModel.trainPreprocessSentences(sentences)

trainModel.trainVocabulary()

trainModel.trainTfMatrix()

trainModel.trainIdfMatrix()

trainModel.trainTfIdfMatrix()





