import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

class AdmissionModel:
    def __init__(self):
        logger.info("Admission Screening Model Initialized.")
        
    def predict_score(self, gpa, test_score, essay):
        """
        Mock ML prediction model. 
        In reality, this would use a serialized Pickled model (e.g., sklearn RandomForest).
        For now, we use a heuristic based on GPA (0.0 to 4.0), Test Score (e.g., SAT up to 1600), 
        and essay length.
        """
        try:
            gpa = float(gpa)
            test_score = float(test_score)
            
            # Normalize to 0-100 scale roughly
            gpa_score = (gpa / 4.0) * 40 # Up to 40 points
            test_score_norm = (test_score / 1600.0) * 40 # Up to 40 points
            
            # Give up to 20 points for essay effort (based on length up to 500 words)
            words = len(str(essay).split())
            essay_score = min((words / 500.0) * 20, 20)
            
            total_score = gpa_score + test_score_norm + essay_score
            
            # Generate insights
            details_list = []
            if gpa >= 3.5: details_list.append("Strong GPA")
            if test_score >= 1300: details_list.append("Competitive Test Scores")
            if words >= 300: details_list.append("Sufficient Essay Length")
            
            details = ", ".join(details_list) if details_list else "Average profile"
            
            return {
                "score": round(float(total_score), 2), # type: ignore
                "details": details
            }
            
        except Exception as e:
            logger.error(f"Prediction error: {e}")
            return {"score": 50, "details": "Error calculating score, defaulted to 50."}

class ChatbotModel:
    def __init__(self):
        logger.info("Chatbot Model Initialized.")
        
    def get_response(self, message):
        """
        Mock AI Chatbot Model.
        In reality, this would integrate with OpenAI API or a local LLM.
        """
        msg = str(message).lower()
        
        if "status" in msg:
            return "You can check your application status on the dashboard."
        elif "deadline" in msg:
            return "The application deadline for the Fall semester is December 1st."
        elif "hello" in msg or "hi" in msg:
            return "Hello! How can I assist you with your admission application today?"
        else:
            return "I am an AI assistant for the admission system. Please ask me about deadlines, status, or application requirements."