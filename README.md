# Study Tracker

A self-hosted Flask-based study tracker application that helps you organize and track your study progress across different subjects or topics.

## Features

- **Dark Mode Interface**: Clean, easy-on-the-eyes dark theme for comfortable studying
- **Multiple Study Lists**: Create and manage different study lists for various subjects
- **Real-time Progress Tracking**: Instantly save task completion status to local JSON files
- **Responsive Design**: Works well on desktop and mobile devices
- **No Database Required**: Uses local JSON files for simple, portable data storage

## Quick Start

1. **Install Dependencies**:
   ```bash
   python3 -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install flask
   ```

2. **Run the Application**:
   ```bash
   python app.py
   ```

3. **Access the App**: Open your browser and go to `http://127.0.0.1:5000`

## How It Works

The application consists of:
- **Backend**: Flask server with REST API endpoints
- **Frontend**: Vanilla JavaScript, HTML, and CSS
- **Storage**: Local JSON files in the `data/` directory

When you visit the site, a modal will appear showing all available study lists. Select a list to view and track your study tasks.

## Creating New Study Lists

### JSON File Structure

Create new JSON files in the `data/` directory following this template:

```json
{
  "title": "Your Study List Title",
  "tasks": [
    {
      "id": 1,
      "task": "Description of the first study step",
      "completed": false
    },
    {
      "id": 2,
      "task": "Description of the second study step", 
      "completed": false
    }
    // Add more tasks as needed
  ]
}
```

### Required Fields

- **title** (string): The name of your study list
- **tasks** (array): Array of task objects
  - **id** (integer): Unique identifier for each task (must be unique within the list)
  - **task** (string): Description of what needs to be studied
  - **completed** (boolean): Current completion status (true/false)

### File Naming

- Save files in the `data/` directory
- Use `.json` extension
- Use lowercase letters, numbers, and underscores
- Examples:
  - `data/programming_basics.json`
  - `data/history_timeline.json`
  - `data/language_phrases.json`

### Example Study List

```json
{
  "title": "Python Programming Basics",
  "tasks": [
    {
      "id": 1,
      "task": "Learn Python syntax and basic data types",
      "completed": false
    },
    {
      "id": 2,
      "task": "Practice writing functions and loops",
      "completed": false
    },
    {
      "id": 3,
      "task": "Understand object-oriented programming concepts",
      "completed": false
    },
    {
      "id": 4,
      "task": "Work on a simple Python project",
      "completed": false
    }
  ]
}
```

## Project Structure

```
StudyChecklist/
├── app.py              # Flask backend application
├── data/               # JSON files for study lists
│   ├── linear_algebra.json
│   └── korean_vocab.json
├── static/             # Frontend assets
│   ├── style.css       # Dark mode styling
│   └── script.js       # Frontend logic
├── templates/          # HTML templates
│   └── index.html      # Main page template
└── README.md           # This file
```

## API Endpoints

- `GET /` - Main application page
- `GET /api/lists` - Get list of available study lists
- `GET /api/list/<list_name>` - Get tasks for a specific list
- `POST /api/update` - Update task completion status

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to submit issues and enhancement requests!

## Support

For support, email the developer or create an issue in the repository.