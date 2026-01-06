from flask import Flask, jsonify, render_template, request
from flask_cors import CORS
import numpy as np
import joblib

app = Flask(__name__)
CORS(app)

model = joblib.load(r'D:\laragon\www\Diabetes_Predict\app\model\diabetes_model.pkl')
scaler = joblib.load(r'D:\laragon\www\Diabetes_Predict\app\model\scaler.pkl')

@app.route('/predict', methods=['POST'])
def predict():
    data = request.json

    features = np.array([
        data['pregnancies'],
        data['glucose'],
        data['bloodPressure'],
        data['skinThickness'],
        data['insulin'],
        data['bmi'],
        data['diabetesPedigreeFunction'],
        data['age']
    ]).reshape(1, -1)

    features = scaler.transform(features)
    prediction = model.predict(features)[0]

    return jsonify({
        "prediction": "Diabetes Detected" if prediction == 1 else "No Diabetes"
    })

if __name__ == '__main__':
    app.run(debug=True)