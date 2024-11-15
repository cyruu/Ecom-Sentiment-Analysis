import numpy as np
import pandas as pd




print("loaded from cache")

loadedIDFMatrix = np.load("cachedtfidfmatrix.npy")
print(loadedIDFMatrix)
# print("term freq")
# loadedTermFrequencyMatrix = np.load("cachetermfrequency.npy")
# print(loadedTermFrequencyMatrix)
# print("IDF ")
# loadedIdfMatrix = np.load("cachedidfmatrix.npy")
# print(loadedIdfMatrix)
# print("TFIDF")
# print("loaded cached tfidf matrix")
# loadedTfIdfMatrix = np.load("cachedtfidfmatrix.npy")
# loadedTfIdfMatrix = pd.DataFrame(loadedTfIdfMatrix,columns=loadedVocabulary)
# print(loadedTfIdfMatrix)
# print("loaded cached cachedpreprocessedsentences array")
# loadedPreprocessedSentences = np.load("cachedpreprocessedsentences.npy")
# # loadedPreprocessedSentences = pd.DataFrame(loadedPreprocessedSentences,columns=loadedVocabulary)
# print(loadedPreprocessedSentences)