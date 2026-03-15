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
        
        # Advanced intent dictionary
        self.knowledge_base = {
            "status": "You can check your application status by logging into your dashboard and navigating to the 'Application Status' tab. Updates are posted within 48 hours of any changes.",
            "deadline": "The application deadline for the Fall semester is December 1st. For the Spring semester, the deadline is October 15th. Early action applications are due November 1st.",
            "hello": "Hello! I am the AI Admission Assistant. How can I help you today? You can ask me about deadlines, application status, scholarships, tuition, housing, or requirements.",
            "scholarship": "We offer several merit-based and need-based scholarships. The priority deadline for scholarship consideration is January 15th. Check the 'Financial Aid' section for specific forms.",
            "financial aid": "For financial aid, you must submit your FAFSA by March 1st. Our school code is 001234. We recommend applying early to maximize your eligible aid.",
            "tuition": "For the current academic year, in-state tuition is approximately $10,500 per year, and out-of-state tuition is $28,000 per year, excluding room and board.",
            "housing": "Freshmen are required to live on campus. We have traditional dorms and suite-style options. Housing applications open on February 1st.",
            "requirements": "Admission requirements include submitting your high school transcript, SAT/ACT scores (optional for 2026), a personal essay, and two letters of recommendation.",
            "major": "We offer over 100 undergraduate majors. Some of our most popular programs include Computer Science, Business Administration, Engineering, and Nursing.",
            "international": "International students must also submit TOEFL or IELTS scores to demonstrate English proficiency, along with a statement of financial support.",
            "transfer": "Transfer students are welcome! You must have completed at least 24 college credits with a minimum GPA of 2.5 to be eligible for transfer admission."
        }
        
    def get_response(self, message):
        """
        Advanced Mock AI Chatbot Model using intent matching.
        """
        msg = str(message).lower()
        
        # Basic intent matching
        best_match = None
        for key in self.knowledge_base:
            if key in msg:
                best_match = self.knowledge_base[key]
                break
                
        if best_match:
            return best_match
            
        # Fallback responses based on interrogatives
        if "how" in msg or "what" in msg or "when" in msg or "where" in msg:
            return "That's a great question! While I don't have the exact answer right now, our admissions counselors are available Monday-Friday. You can email admissions@university.edu for specific details."
            
        return "I am the advanced AI assistant for the admission system. I can provide detailed information about deadlines, requirements, tuition, scholarships, housing, and more. What would you like to know?"
