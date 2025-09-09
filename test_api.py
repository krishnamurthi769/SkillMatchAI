import requests
import json

def test_analyze_endpoint():
    """Test the /analyze endpoint with sample data"""
    url = "http://localhost:8000/analyze"
    
    # Sample data
    data = {
        "skills": ["Python", "JavaScript", "SQL"],
        "job_description": "We are looking for a full-stack developer with experience in React, FastAPI, and cloud technologies.",
        "projects": "Currently working on a machine learning project using Python and TensorFlow",
        "transcript": "Bachelor's degree in Computer Science with courses in algorithms and data structures"
    }
    
    try:
        response = requests.post(url, json=data)
        print(f"Status Code: {response.status_code}")
        print("Response:")
        print(json.dumps(response.json(), indent=2))
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_analyze_endpoint()