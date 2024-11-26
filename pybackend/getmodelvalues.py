# Load preprocessed sentences
import pickle
from scipy.sparse import csr_matrix, save_npz, load_npz
import pandas as pd

# preprocessed sentences
with open("cachedpreprocessedsentences.pkl", "rb") as f:
    cachedpreprocessedsentences = pickle.load(f)
print("cachedpreprocessedsentences")
print(cachedpreprocessedsentences,len(cachedpreprocessedsentences))

# vocabulary
with open("cachedvocabulary.pkl", "rb") as f:
    cachedvocabulary = pickle.load(f)
print("cachedvocabulary")
print(cachedvocabulary,len(cachedvocabulary))


# tf sparse matrix
print("cachedtfsparsematrix")
tfSparseMatrix = load_npz("cachedtfsparsematrix.npz")
tfSparseMatrix = tfSparseMatrix.toarray()
df = pd.DataFrame(tfSparseMatrix,columns=cachedvocabulary)
print(df)

# idf sparse matrix
print("cachedidfsparsematrix")
idfSparseMatrix = load_npz("cachedidfsparsematrix.npz")
idfSparseMatrix = idfSparseMatrix.toarray()
df = pd.DataFrame(idfSparseMatrix,columns=cachedvocabulary)
print(df)

# tfidf sparse matrix
print("cachedtfidfsparsematrix")
tfidfSparseMatrix = load_npz("cachedtfidfsparsematrix.npz")
tfidfSparseMatrix = tfidfSparseMatrix.toarray()
df = pd.DataFrame(tfidfSparseMatrix,columns=cachedvocabulary)
print(df)