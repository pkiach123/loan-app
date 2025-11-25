from flask import Flask, request, jsonify
from flask_cors import CORS
import uuid
from datetime import datetime

app = Flask(__name__)
CORS(app)  # Enable CORS for frontend communication

# In-memory storage (replace with database later)
loans = []

# Root endpoint
@app.route('/', methods=['GET'])
def home():
    return jsonify({'message': 'Loan Management System API', 'status': 'running'})

# Apply for a loan
@app.route('/api/loans/apply', methods=['POST'])
def apply_loan():
    try:
        data = request.get_json()
        
        # Validate required fields
        required_fields = ['full_name', 'id_number', 'phone_number', 'amount', 'loan_type', 'interest_rate', 'duration_months']
        for field in required_fields:
            if field not in data:
                return jsonify({'error': f'Missing required field: {field}'}), 400
        
        # Extract data
        full_name = data.get('full_name')
        id_number = data.get('id_number')
        phone_number = data.get('phone_number')
        amount = float(data.get('amount'))
        loan_type = data.get('loan_type')
        interest_rate = float(data.get('interest_rate'))
        duration_months = int(data.get('duration_months'))
        
        # Validate data
        if amount <= 0:
            return jsonify({'error': 'Loan amount must be greater than 0'}), 400
        if duration_months <= 0:
            return jsonify({'error': 'Duration must be greater than 0'}), 400
        
        # Calculate monthly payment
        # Formula: Monthly Payment = (Principal + Total Interest) / Duration
        total_interest = (amount * interest_rate * duration_months) / (100 * 12)
        total_amount = amount + total_interest
        monthly_payment = round(total_amount / duration_months, 2)
        
        # Generate unique loan ID
        loan_id = str(uuid.uuid4())[:8].upper()
        
        # Create loan object
        loan = {
            'loan_id': loan_id,
            'full_name': full_name,
            'id_number': id_number,
            'phone_number': phone_number,
            'amount': amount,
            'loan_type': loan_type,
            'interest_rate': interest_rate,
            'duration_months': duration_months,
            'monthly_payment': monthly_payment,
            'total_amount': round(total_amount, 2),
            'status': 'pending',
            'created_at': datetime.now().isoformat()
        }
        
        # Store loan (in-memory for now)
        loans.append(loan)
        
        # Return success response
        return jsonify({
            'message': 'Loan application submitted successfully',
            'loan_id': loan_id,
            'monthly_payment': monthly_payment,
            'total_amount': round(total_amount, 2),
            'status': 'pending'
        }), 201
        
    except ValueError as e:
        return jsonify({'error': f'Invalid data format: {str(e)}'}), 400
    except Exception as e:
        return jsonify({'error': f'Server error: {str(e)}'}), 500

# GET all loans
@app.route('/api/loans', methods=['GET'])
def get_loans():
    return jsonify({
        'message': 'Loans retrieved successfully',
        'count': len(loans),
        'loans': loans
    }), 200

# GET single loan by ID
@app.route('/api/loans/<loan_id>', methods=['GET'])
def get_loan(loan_id):
    loan = next((l for l in loans if l['loan_id'] == loan_id), None)
    if loan:
        return jsonify({'loan': loan}), 200
    return jsonify({'error': 'Loan not found'}), 404

# Health check endpoint
@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({
        'status': 'healthy',
        'timestamp': datetime.now().isoformat(),
        'total_loans': len(loans)
    }), 200

if __name__ == '__main__':
    print("🚀 Starting Flask Loan Management API...")
    print("📍 Server running on: http://127.0.0.1:5000")
    print("📍 API Base URL: http://127.0.0.1:5000/api")
    app.run(debug=True, port=5000)