
import pickle
from TrainModelClass import TrainModelClass
import pandas as pd
import numpy as np
trainModel = TrainModelClass()

# working with test sentences (correct)
# sentences = [
#     "i love food",
#     "great service",
#     "i hate ambiance"

# ]

df = pd.read_csv("test.csv")
# sentences = df["review"].to_numpy()
label = df["label"].to_numpy()

# 1. train preprocess sentences
# 2. train create vocabulary
# 3. train TF Matrix
# 4. train IDF Matrix
# 5. train TF-IDF Matrix

# trainModel.trainPreprocessSentences(sentences)

# trainModel.trainVocabulary()

# trainModel.trainTfMatrix()

# trainModel.trainIdfMatrix()

# trainModel.trainTfIdfMatrix()

# print("Calculating  total sentences, total neg and pos")
# totalSentences = len(label)
# totalPositiveSentence = np.count_nonzero(label == 1)
# totalNegativeSentence = np.count_nonzero(label == 0)
# print("done")

# print(totalSentences,totalPositiveSentence,totalNegativeSentence)
# print("Writing result totalSentences into a file...")
# # Preprocess and store
# with open("cachedtotalsentences.pkl", "wb") as f:
#     pickle.dump(totalSentences, f)
# print("Writing into file complete.")

# print("Writing result totalPositiveSentence into a file...")
# # Preprocess and store
# with open("cachedtotalpositivesentences.pkl", "wb") as f:
#     pickle.dump(totalPositiveSentence, f)
# print("Writing into file complete.")

# print("Writing result totalNegativeSentence into a file...")
# # Preprocess and store
# with open("cachedtotalnegativesentences.pkl", "wb") as f:
#     pickle.dump(totalNegativeSentence, f)
# print("Writing into file complete.")

# print(label,len(label))
# print("training label of csv file and writing in cachedlabels.pkl...")
# with open("cachedlabels.pkl", "wb") as f:
#     pickle.dump(label, f)
# print("done")