from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from werkzeug.security import generate_password_hash, check_password_hash
from jwt import encode, decode, ExpiredSignatureError
from bson import ObjectId
import datetime, random
from food_list import food_list

app = Flask(__name__)
CORS(app, supports_credentials=True)
app.config['SECRET_KEY'] = 'your_secret_key'

client = MongoClient("mongodb+srv://Eliana:Eliana26@cluster0.whz7yri.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")
db = client["ecommerce"]
users_col = db["users"]
history_col = db["history"]

@app.route('/')
def index():
    return jsonify({"message": "Recommendation API running!"})

@app.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    if users_col.find_one({'email': data['email']}):
        return jsonify({'error': 'User already exists'}), 400
    hashed_pw = generate_password_hash(data['password'])
    users_col.insert_one({'email': data['email'], 'password': hashed_pw})
    return jsonify({'message': 'User registered successfully'})

@app.route('/login', methods=['POST'])
def login():
    data = request.get_json()
    user = users_col.find_one({'email': data['email']})
    if user and check_password_hash(user['password'], data['password']):
        token = encode({
            'id': str(user['_id']),
            'exp': datetime.datetime.utcnow() + datetime.timedelta(hours=24)
        }, app.config['SECRET_KEY'], algorithm='HS256')
        token_str = token if isinstance(token, str) else token.decode('utf-8')
        return jsonify({'token': token_str})
    return jsonify({'error': 'Invalid credentials'}), 401

def decode_token(token):
    try:
        token_value = token.split(" ")[-1]
        decoded = decode(token_value, app.config['SECRET_KEY'], algorithms=['HS256'])
        return decoded['id']
    except ExpiredSignatureError:
        return 'expired'
    except Exception:
        return None

@app.route('/purchase', methods=['POST'])
def purchase():
    token = request.headers.get('Authorization')
    user_id = decode_token(token)
    if not user_id or user_id == 'expired':
        return jsonify({'error': 'Unauthorized'}), 401

    data = request.get_json()
    for item in data.get('items', []):
        product = next((p for p in food_list if str(p['_id']) == str(item['_id'])), None)
        category = product.get('category') if product else ''
        history_col.insert_one({
            'user_id': ObjectId(user_id),
            'product_id': str(item['_id']),
            'category': category,
            'type': 'purchase',
            'timestamp': datetime.datetime.utcnow()
        })
    return jsonify({'message': 'Purchase recorded'})

@app.route('/browse', methods=['POST'])
def browse():
    token = request.headers.get('Authorization')
    user_id = decode_token(token)
    if not user_id or user_id == 'expired':
        return jsonify({'error': 'Unauthorized'}), 401

    data = request.get_json()
    product_id = data.get('product_id')
    product = next((p for p in food_list if str(p['_id']) == str(product_id)), None)
    category = product.get('category') if product else ''

    history_col.insert_one({
        'user_id': ObjectId(user_id),
        'product_id': product_id,
        'category': category,
        'type': 'browse',
        'timestamp': datetime.datetime.utcnow()
    })
    return jsonify({'message': 'Browsing activity recorded'})

@app.route('/preference', methods=['POST'])
def preference():
    token = request.headers.get('Authorization')
    user_id = decode_token(token)
    if not user_id or user_id == 'expired':
        return jsonify({'error': 'Unauthorized'}), 401

    data = request.get_json()
    product_id = data.get('product_id')
    product = next((p for p in food_list if str(p['_id']) == str(product_id)), None)
    category = product.get('category') if product else ''

    history_col.insert_one({
        'user_id': ObjectId(user_id),
        'product_id': product_id,
        'category': category,
        'type': 'preference',
        'timestamp': datetime.datetime.utcnow()
    })
    return jsonify({'message': 'Preference recorded'})

@app.route('/recommend', methods=['GET'])
def recommend():
    token = request.headers.get('Authorization')
    user_id = decode_token(token)
    if not user_id or user_id == 'expired':
        return jsonify({'error': 'Unauthorized'}), 401

    user_obj_id = ObjectId(user_id)
    history = list(history_col.find({'user_id': user_obj_id}))

    if not history:
        return jsonify(random.sample(food_list, min(6, len(food_list))))

    categories = [h['category'] for h in history if h.get('category')]
    category_count = {cat: categories.count(cat) for cat in set(categories)}
    sorted_categories = sorted(category_count, key=category_count.get, reverse=True)

    recommended, interacted_ids = [], {h['product_id'] for h in history}
    for cat in sorted_categories:
        cat_products = [p for p in food_list if p['category'] == cat and str(p['_id']) not in interacted_ids]
        recommended.extend(cat_products)
        if len(recommended) >= 6:
            break

    if len(recommended) < 6:
        remaining = [p for p in food_list if str(p['_id']) not in interacted_ids and p not in recommended]
        recommended.extend(random.sample(remaining, min(6 - len(recommended), len(remaining))))

    return jsonify(recommended[:6])

if __name__ == '__main__':
    app.run(debug=True)
