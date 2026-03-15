import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from flask import Flask, request, jsonify # type: ignore
from model import AdmissionModel, ChatbotModel # type: ignore

app = Flask(__name__)

# Initialize our ML "models"
admission_model = AdmissionModel()
chatbot_model = ChatbotModel()


@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()
    if not data:
        return jsonify({"error": "No input provided"}), 400
        
    gpa = data.get('gpa', 0)
    test_score = data.get('testScore', 0)
    essay = data.get('essay', '')
    
    # Run the prediction
    result = admission_model.predict_score(gpa, test_score, essay)
    
    return jsonify(result), 200

@app.route('/chat', methods=['POST'])
def chat():
    data = request.get_json()
    if not data:
         return jsonify({"error": "No input provided"}), 400
         
    message = data.get('message', '')
    
    # Get the AI response
    reply = chatbot_model.get_response(message)
    
    return jsonify({"reply": reply}), 200

if __name__ == '__main__':
    print("Starting AI Engine on port 5001...")
    # Run on port 5001 as specified in the Node architecture
    app.run(port=5001, debug=True)