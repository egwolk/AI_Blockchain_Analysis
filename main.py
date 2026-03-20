import pandas as pd
from sklearn.ensemble import IsolationForest

# Load data
df = pd.read_csv("procurement.csv")

# Select numerical features
X = df[["bid_amount", "avg_cost"]]

# Train model
model = IsolationForest(contamination=0.25)
df["anomaly"] = model.fit_predict(X)

# Convert output
df["risk_flag"] = df["anomaly"].apply(lambda x: "High Risk" if x == -1 else "Normal")

print(df)