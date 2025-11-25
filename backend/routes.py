from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from datetime import timedelta
from models import db, User, Loan

api_bp = Blueprint('api', __name__)

@api_bp.route('/', methods=['GET'])
def home():
    return jsonify({
        "message": "Loan App API",
        "status": "running"
    }), 200

@api_bp.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy"}), 200

@api_bp.route('/loans/apply', methods=['POST'])
def apply_loan():
    try:
        data = request.get_json()
        print("Received loan application:", data)  # Debug log
        
        # Create new loan (without user authentication for now)
        loan = Loan(
            user_id=1,  # Default user for now
            amount=float(data.get('amount')),
            purpose=data.get('loan_type', 'personal')
        )
        
        db.session.add(loan)
        db.session.commit()
        
        # Calculate monthly payment
        principal = float(data.get('amount'))
        interest_rate = float(data.get('interest_rate', 5)) / 100 / 12
        months = int(data.get('duration_months'))
        
        monthly_payment = (principal * interest_rate * (1 + interest_rate) ** months) / \
                         ((1 + interest_rate) ** months - 1)
        
        return jsonify({
            "message": "Loan application submitted successfully",
            "loan_id": loan.id,
            "amount": loan.amount,
            "status": loan.status,
            "monthly_payment": round(monthly_payment, 2)
        }), 201
        
    except Exception as e:
        print("Error:", str(e))  # Debug log
        return jsonify({"error": str(e)}), 500

@api_bp.route('/loans', methods=['GET'])
def get_loans():
    try:
        loans = Loan.query.all()
        return jsonify({
            "loans": [{
                "id": loan.id,
                "amount": loan.amount,
                "purpose": loan.purpose,
                "status": loan.status,
                "applied_at": loan.applied_at.isoformat() if loan.applied_at else None
            } for loan in loans]
        }), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500