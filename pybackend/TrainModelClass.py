
from DataClass import DataClass
from TfIdfClass import TfIdfClass
import numpy as np
import pandas as pd
class TrainModelClass:


    def __init__(self):
        self.dc = DataClass()
        self.tfidf = TfIdfClass()
        pass
    
    def trainPreprocessSentences(self,sentences):
        print("Started Training raw sentences to preprocessed sentences")
        preprocessedSentences = self.dc.preprocessSentences(sentences)
        np.save("cachedpreprocessedsentences.npy", preprocessedSentences)
        print("Finished Training preprocessed sentences. Saving to cachedpreprocessedsentences.npy")
        pass



    def trainVocabulary(self):
        # load preprocessed sentences from file
        print("loading preprocessed sentences from file")
        loadedPreprocessedSentences = np.load("cachedpreprocessedsentences.npy")
        print("done")
        print("Started Training Vocabulary from sentences")
        vocabulary = self.tfidf.createVocabulary(loadedPreprocessedSentences)
        np.save("cachedvocabulary.npy", vocabulary)
        print("Finished Training Vocabulary. Saving to cachedvocabulary.npy")
        

    def trainTfMatrix(self):
        # load Vocabulary from file
        print("loading vocabulary from file")
        loadedVocabulary = np.load("cachedvocabulary.npy")
        print("done")
        # load preprocessed sentences from file
        print("loading preprocessed sentences from file")
        loadedPreprocessedSentences = np.load("cachedpreprocessedsentences.npy")
        print("done")
        print("Started Training TF Array ")
        tfMatrix = self.tfidf.createTfMatrix(loadedPreprocessedSentences,loadedVocabulary)
        np.save("cachedtfmatrix.npy", tfMatrix)
        print("Finished Training TF Matrix. Saving to cachedtfmatrix.npy")

        pass

    def trainIdfMatrix(self):
        # load Vocabulary from file
        print("loading vocabulary from file")
        loadedVocabulary = np.load("cachedvocabulary.npy")
        print("done")
        # load preprocessed sentences from file
        print("loading preprocessed sentences from file")
        loadedPreprocessedSentences = np.load("cachedpreprocessedsentences.npy")
        print("done")
        print("Started Training IDF Array ")
        tfMatrix = self.tfidf.createIdfMatrix(loadedPreprocessedSentences,loadedVocabulary)
        np.save("cachedidfmatrix.npy", tfMatrix)
        print("Finished Training IDF Matrix. Saving to cachedidfmatrix.npy")
        pass

    def trainTfIdfMatrix(self):
        # load Vocabulary from file
        print("loading vocabulary from file")
        loadedVocabulary = np.load("cachedvocabulary.npy")
        print("done")
        # load preprocessed sentences from file
        print("loading preprocessed sentences from file")
        loadedPreprocessedSentences = np.load("cachedpreprocessedsentences.npy")
        print("done")
        # load TF array from file
        print("loading Tf Array from file")
        loadedTfArray = np.load("cachedtfmatrix.npy")
        print("done")
        # load IDF array from file
        print("loading IDF Array from file")
        loadedIdfArray = np.load("cachedidfmatrix.npy")
        print("done")
        print("Converting Tf array and Idf array to dataframe")
        loadedTfArray = pd.DataFrame(loadedTfArray,columns=loadedVocabulary)
        loadedIdfArray = pd.DataFrame(loadedIdfArray,columns=loadedVocabulary)
        print("done")

        print("Started Training TF-IDF Array ")
        tfIdfMatrix = self.tfidf.calculateTfIdfMatrix(loadedPreprocessedSentences,loadedTfArray,loadedIdfArray,loadedVocabulary)
        np.save("cachedtfidfmatrix.npy", tfIdfMatrix)
        print("Finished Training TF-IDF Matrix. Saving to cachedtfidfmatrix.npy")
