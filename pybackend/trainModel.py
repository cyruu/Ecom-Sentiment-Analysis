
from TrainModelClass import TrainModelClass
import pandas as pd
trainModel = TrainModelClass()


# working with test sentences (correct)
sentences = [
    "i love food",
    "great service",
    "i hate ambiance"

]

# df = pd.read_csv("writtentest.csv")
# sentences = df["review"].to_numpy()
# label = df["label"].to_numpy()

# 1. train preprocess sentences
# 2. train create vocabulary
# 3. train TF Matrix
# 4. train IDF Matrix
# 5. train TF-IDF Matrix

# trainModel.trainPreprocessSentences(sentences) #need spacy

trainModel.trainVocabulary(sentences)

# trainModel.trainTfMatrix()

# trainModel.trainIdfMatrix()

# trainModel.trainTfIdfMatrix()





