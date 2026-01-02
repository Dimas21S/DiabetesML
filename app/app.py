from flask import Flask, jsonify, render_template, request
import numpy as np
import joblib

app = Flask(__name__)

model = joblib.load('model/diabetes_model.pkl')
scaler = joblib.load('model/scaler.pkl')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = [
            float(request.form['pregnancies']),
            float(request.form['glucose']),
            float(request.form['blood_pressure']),
            float(request.form['skin_thickness']),
            float(request.form['insulin']),
            float(request.form['bmi']),
            float(request.form['dpf']),
            float(request.form['age'])
        ]

        data = np.array(data).reshape(1, -1)
        data = scaler.transform(data)

        prediction = model.predict(data)[0]

        result = "Diabetes Detected" if prediction == 1 else "No Diabetes"

        return render_template('index.html', prediction=result)

    except Exception as e:
        return f"Error: {e}"

if __name__ == '__main__':
    app.run(debug=True)