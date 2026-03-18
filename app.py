from flask import Flask, render_template, jsonify, request
import os
import json

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/api/lists', methods=['GET'])
def get_lists():
    data_dir = 'data'
    if not os.path.exists(data_dir):
        return jsonify([])
    files = os.listdir(data_dir)
    lists = [f[:-5] for f in files if f.endswith('.json')]
    return jsonify(lists)

@app.route('/api/list/<list_name>', methods=['GET'])
def get_list(list_name):
    file_path = f'data/{list_name}.json'
    if not os.path.exists(file_path):
        return jsonify({'error': 'List not found'}), 404
    with open(file_path, 'r') as f:
        data = json.load(f)
    return jsonify(data)

@app.route('/api/update', methods=['POST'])
def update_task():
    data = request.get_json()
    list_name = data.get('list_name')
    task_id = data.get('task_id')
    completed = data.get('completed')

    if not all([list_name, task_id is not None, completed is not None]):
        return jsonify({'error': 'Missing required fields'}), 400

    file_path = f'data/{list_name}.json'
    if not os.path.exists(file_path):
        return jsonify({'error': 'List not found'}), 404

    with open(file_path, 'r') as f:
        list_data = json.load(f)

    for task in list_data['tasks']:
        if task['id'] == task_id:
            task['completed'] = completed
            break
    else:
        return jsonify({'error': 'Task not found'}), 404

    with open(file_path, 'w') as f:
        json.dump(list_data, f, indent=2)

    return jsonify({'success': True})

if __name__ == '__main__':
    app.run(debug=True)