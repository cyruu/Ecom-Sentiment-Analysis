
import datetime
import h5py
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
        startTime = datetime.datetime.now()
        print()
        print("-----------------------------------------------------------------------------")
        print("Started Training raw sentences to preprocessed sentences...")
        preprocessedSentences = self.dc.preprocessSentences(sentences)
        #save as np
        # np.save("cachedpreprocessedsentences.npy", preprocessedSentences)
        # save as h5py
        with h5py.File('cachedpreprocessedsentences.h5', 'w') as f:
            f.create_dataset('cachedpreprocessedsentences', data=preprocessedSentences)
        print("Finished Training preprocessed sentences. Saving to cachedpreprocessedsentences.h5")
        finishTime = datetime.datetime.now()
        totalTimeSeconds = (finishTime-startTime).total_seconds()
        print(f"Total Seconds = {totalTimeSeconds}")
        print(f"Total Minutes = {totalTimeSeconds/60}")
        
        pass



    def trainVocabulary(self):
        startTime = datetime.datetime.now()
        print()
        print("-----------------------------------------------------------------------------")
        print("Started training Vocabulary...")
        # load preprocessed sentences from file
        print("loading preprocessed sentences from file")
        # loadedPreprocessedSentences = np.load("cachedpreprocessedsentences.npy")
        with h5py.File('cachedpreprocessedsentences.h5', 'r') as f:
            if 'cachedpreprocessedsentences' in f:
                loadedPreprocessedSentences = f['cachedpreprocessedsentences'][:] # type: ignore
                loadedPreprocessedSentences = [bs.decode('utf-8') for bs in loadedPreprocessedSentences] # type: ignore
            else:
                print("Dataset 'cachedpreprocessedsentences' not found.")
        print("done")
<<<<<<< HEAD

        vocabulary = self.tfidf.createVocabulary(loadedPreprocessedSentences)
=======
        print("Creating tf array")

        vocabulary = self.tfidf.createVocabulary(loadedPreprocessedSentences)
        print("Done")
>>>>>>> 3fd796a20e0e27c7c2cdca0a06f383f3829b66ee
        # np.save("cachedvocabulary.npy", vocabulary)
        with h5py.File('cachedvocabulary.h5', 'w') as f:
            f.create_dataset('cachedvocabulary', data=vocabulary)
        print("Finished Training Vocabulary. Saving to cachedvocabulary.h5")
        finishTime = datetime.datetime.now()
        totalTimeSeconds = (finishTime-startTime).total_seconds()
        print(f"Total Seconds = {totalTimeSeconds}")
        print(f"Total Minutes = {totalTimeSeconds/60}")
        

    def trainTfMatrix(self):
        startTime = datetime.datetime.now()
        print()
        print("-----------------------------------------------------------------------------")
        print("Started training TF array...")
        # load preprocessed sentences from file
        print("loading preprocessed sentences from file")
        # loadedPreprocessedSentences = np.load("cachedpreprocessedsentences.npy")
        with h5py.File('cachedpreprocessedsentences.h5', 'r') as f:
            if 'cachedpreprocessedsentences' in f:
                loadedPreprocessedSentences = f['cachedpreprocessedsentences'][:] # type: ignore
                loadedPreprocessedSentences = [bs.decode('utf-8') for bs in loadedPreprocessedSentences] # type: ignore
            else:
                print("Dataset 'cachedpreprocessedsentences' not found.")
<<<<<<< HEAD
        print("done")
        # load Vocabulary from file
        print("loading Vocabulary from file")
        # loadedPreprocessedSentences = np.load("cachedpreprocessedsentences.npy")
        with h5py.File('cachedvocabulary.h5', 'r') as f:
            if 'cachedvocabulary' in f:
                loadedVocabulary = f['cachedvocabulary'][:] # type: ignore
                loadedVocabulary = [bs.decode('utf-8') for bs in loadedVocabulary] # type: ignore
            else:
                print("Dataset 'cachedvocabulary' not found.")
        print("done")
        tfMatrix = self.tfidf.createTfMatrix(loadedPreprocessedSentences,loadedVocabulary)
        # save to file
        with h5py.File('cachedtfarray.h5', 'w') as f:
            f.create_dataset('cachedtfarray', data=tfMatrix)
        print("Finished Training TF Matrix. Saving to cachedtfmatrix.npy as 2D array.")
=======
        print("done")
        # load Vocabulary from file
        print("loading Vocabulary from file")
        # loadedPreprocessedSentences = np.load("cachedpreprocessedsentences.npy")
        with h5py.File('cachedvocabulary.h5', 'r') as f:
            if 'cachedvocabulary' in f:
                loadedVocabulary = f['cachedvocabulary'][:] # type: ignore
                loadedVocabulary = [bs.decode('utf-8') for bs in loadedVocabulary] # type: ignore
            else:
                print("Dataset 'cachedvocabulary' not found.")
        print("done")
        print("creating tf array")
        tfMatrix = self.tfidf.createTfMatrix(loadedPreprocessedSentences,loadedVocabulary)
        print("done")
        
        # save to file
        with h5py.File('cachedtfarray.h5', 'w') as f:
            f.create_dataset('cachedtfarray', data=tfMatrix)
        print("Finished Training TF array. Saving to cachedtfmatrix.npy as 2D array.")
>>>>>>> 3fd796a20e0e27c7c2cdca0a06f383f3829b66ee
        finishTime = datetime.datetime.now()
        totalTimeSeconds = (finishTime-startTime).total_seconds()
        print(f"Total Seconds = {totalTimeSeconds}")
        print(f"Total Minutes = {totalTimeSeconds/60}")

        pass

    def trainIdfMatrix(self):
        startTime = datetime.datetime.now()
        print()
        print("-----------------------------------------------------------------------------")
        print("Started training IDF array...")
<<<<<<< HEAD
        # load Vocabulary from file
        print("loading vocabulary from file")
        loadedVocabulary = np.load("cachedvocabulary.npy")
        print("done")
=======
>>>>>>> 3fd796a20e0e27c7c2cdca0a06f383f3829b66ee
        # load preprocessed sentences from file
        print("loading preprocessed sentences from file")
        with h5py.File('cachedpreprocessedsentences.h5', 'r') as f:
            if 'cachedpreprocessedsentences' in f:
                loadedPreprocessedSentences = f['cachedpreprocessedsentences'][:] # type: ignore
                loadedPreprocessedSentences = [bs.decode('utf-8') for bs in loadedPreprocessedSentences] # type: ignore
            else:
                print("Dataset 'cachedpreprocessedsentences' not found.")
        print("done")
<<<<<<< HEAD
        tfMatrix = self.tfidf.createIdfMatrix(loadedPreprocessedSentences,loadedVocabulary)
        np.save("cachedidfmatrix.npy", tfMatrix)
        print("Finished Training IDF Matrix. Saving to cachedidfmatrix.npy as 2D array.")
=======
        # load Vocabulary from file
        print("loading vocabulary from file")
        with h5py.File('cachedvocabulary.h5', 'r') as f:
            if 'cachedvocabulary' in f:
                loadedVocabulary = f['cachedvocabulary'][:] # type: ignore
                loadedVocabulary = [bs.decode('utf-8') for bs in loadedVocabulary] # type: ignore
            else:
                print("Dataset 'cachedvocabulary' not found.")
        print("done")
        print("Creating Idf array")
        idfMatrix = self.tfidf.createIdfMatrix(loadedPreprocessedSentences,loadedVocabulary)
        print("done")
        with h5py.File('cachedidfarray.h5', 'w') as f:
            f.create_dataset('cachedidfarray', data=idfMatrix)

        print("Finished Training IDF array. Saving to cachedidfarray.npy as 2D array.")
>>>>>>> 3fd796a20e0e27c7c2cdca0a06f383f3829b66ee
        finishTime = datetime.datetime.now()
        totalTimeSeconds = (finishTime-startTime).total_seconds()
        print(f"Total Seconds = {totalTimeSeconds}")
        print(f"Total Minutes = {totalTimeSeconds/60}")
        pass

    def trainTfIdfMatrix(self):
        startTime = datetime.datetime.now()
        print()
        print("-----------------------------------------------------------------------------")
        print("Started training TF-IDF array...")
<<<<<<< HEAD
        # load Vocabulary from file
        print("loading vocabulary from file")
        loadedVocabulary = np.load("cachedvocabulary.npy")
        print("done")
=======
>>>>>>> 3fd796a20e0e27c7c2cdca0a06f383f3829b66ee
        # load preprocessed sentences from file
        print("loading preprocessed sentences from file")
        with h5py.File('cachedpreprocessedsentences.h5', 'r') as f:
            if 'cachedpreprocessedsentences' in f:
                loadedPreprocessedSentences = f['cachedpreprocessedsentences'][:] # type: ignore
                loadedPreprocessedSentences = [bs.decode('utf-8') for bs in loadedPreprocessedSentences] # type: ignore
            else:
                print("Dataset 'cachedpreprocessedsentences' not found.")
        print("done")
        # load Vocabulary from file
        print("loading vocabulary from file")
        with h5py.File('cachedvocabulary.h5', 'r') as f:
            if 'cachedvocabulary' in f:
                loadedVocabulary = f['cachedvocabulary'][:] # type: ignore
                loadedVocabulary = [bs.decode('utf-8') for bs in loadedVocabulary] # type: ignore
            else:
                print("Dataset 'cachedvocabulary' not found.")
        print("done")
        # load TF array from file
        print("loading Tf Array from file")
        with h5py.File('cachedtfarray.h5', 'r') as f:
            if 'cachedtfarray' in f:
                loadedTfArray = f['cachedtfarray'][:] # type: ignore
                # loadedTfArray = [bs.decode('utf-8') for bs in loadedTfArray] # type: ignore
                # print(loadedTfArray)
            else:
                print("Dataset 'cachedtfarray' not found.")
        print("done")
        # load IDF array from file
        print("loading IDF Array from file")
        with h5py.File('cachedidfarray.h5', 'r') as f:
            if 'cachedidfarray' in f:
                loadedIdfArray = f['cachedidfarray'][:] # type: ignore
                # loadedIdfArray = [bs.decode('utf-8') for bs in loadedIdfArray] # type: ignore
                # print(loadedIdfArray)
            else:
                print("Dataset 'cachedidfarray' not found.")

        print("done")
        print("Converting Tf array and Idf array to dataframe")
        loadedTfArray = np.array(loadedTfArray)
        loadedTfArray = pd.DataFrame(loadedTfArray,columns=loadedVocabulary)
        loadedIdfArray = np.array(loadedTfArray)
        loadedIdfArray = pd.DataFrame(loadedIdfArray,columns=loadedVocabulary)
        print("done")
<<<<<<< HEAD


        tfIdfMatrix = self.tfidf.calculateTfIdfMatrix(loadedPreprocessedSentences,loadedTfArray,loadedIdfArray,loadedVocabulary)
        np.save("cachedtfidfmatrix.npy", tfIdfMatrix)
        print("Finished Training TF-IDF Matrix. Saving to cachedtfidfmatrix.npy as 2D array.")
=======
        print("Creating Tf-Idf array")
        tfIdfMatrix = self.tfidf.calculateTfIdfMatrix(loadedPreprocessedSentences,loadedTfArray,loadedIdfArray,loadedVocabulary)
        print("done")
         # save to file
        with h5py.File('cachedtfidfarray.h5', 'w') as f:
            f.create_dataset('cachedtfidfarray', data=tfIdfMatrix)
        print("Finished Training TF-IDF array. Saving to cachedtfidfmatrix.h5 as 2D array.")
>>>>>>> 3fd796a20e0e27c7c2cdca0a06f383f3829b66ee
        finishTime = datetime.datetime.now()
        totalTimeSeconds = (finishTime-startTime).total_seconds()
        print(f"Total Seconds = {totalTimeSeconds}")
        print(f"Total Minutes = {totalTimeSeconds/60}")