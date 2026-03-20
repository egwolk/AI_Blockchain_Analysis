from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
from sklearn.ensemble import IsolationForest

app = Flask(__name__)
CORS(app)

@app.route("/analyze", methods=["POST"])
def analyze():
    file = request.files["file"]
    df = pd.read_csv(file)

    # Select features
    X = df[["bid_amount", "avg_cost"]]

    # Train model
    model = IsolationForest(contamination=0.25)
    df["anomaly"] = model.fit_predict(X)

    # Convert to readable labels
    df["risk_flag"] = df["anomaly"].apply(
        lambda x: "High Risk" if x == -1 else "Normal"
    )

    return jsonify(df.to_dict(orient="records"))

if __name__ == "__main__":
    app.run(debug=True)