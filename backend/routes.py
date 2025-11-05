from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from werkzeug.security import generate_password_hash, check_password_hash
from models import User, Loan
from app import db

api_bp = Blueprint('api', __name__)

@api_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    if User.query.filter_by(email=data['email']).first():
        return jsonify({'msg': 'Email already registered'}), 409
    user = User(name=data['name'], email=data['email'],
                password_hash=generate_password_hash(data['password']))
    db.session.add(user)
    db.session.commit()
    return jsonify({'msg': 'Registration successful'}), 201

@api_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    user = User.query.filter_by(email=data['email']).first()
    if user and check_password_hash(user.password_hash, data['password']):
        access_token = create_access_token(identity=user.id)
        return jsonify({'access_token': access_token, 'user': {'name': user.name, 'email': user.email}}), 200
    return jsonify({'msg': 'Invalid credentials'}), 401

@api_bp.route('/loans', methods=['POST'])
@jwt_required()
def apply_loan():
    user_id = get_jwt_identity()
    data = request.json
    loan = Loan(amount=data['amount'], user_id=user_id)
    db.session.add(loan)
    db.session.commit()
    return jsonify({'msg': 'Loan application submitted'}), 201

@api_bp.route('/loans', methods=['GET'])
@jwt_required()
def get_loans():
    user_id = get_jwt_identity()
    loans = Loan.query.filter_by(user_id=user_id).all()
    return jsonify([{'id': l.id, 'amount': l.amount, 'status': l.status} for l in loans]), 200