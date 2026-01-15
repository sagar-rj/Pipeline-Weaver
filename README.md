# Pipeline Weaver

A visual pipeline builder application that allows users to create, configure, and validate node-based workflows through an intuitive drag-and-drop interface. The application consists of a React frontend for the UI and a FastAPI backend for pipeline processing and validation.

## Features

- **Drag-and-Drop Node Editor**: Build workflows by dragging and connecting various node types
- **Multiple Node Types**:
  - Input/Output nodes for data flow
  - Text processing nodes
  - Counter nodes for calculations
  - LLM nodes for AI integration
  - Slack nodes for messaging
  - Translation nodes for language processing
  - Router nodes for conditional logic
  - Note nodes for documentation
- **Pipeline Validation**: Automatic DAG (Directed Acyclic Graph) cycle detection
- **Real-time Configuration**: Configure node properties through an interactive panel
- **Dark/Light Theme**: Toggle between themes for better user experience
- **Submit Workflows**: Send pipeline data to the backend for processing

## Tech Stack

### Frontend
- React 18.2.0
- React Flow 11.8.3 (for node-based diagrams)
- CSS for styling with theme support

### Backend
- FastAPI (Python web framework)
- Pydantic for data validation
- CORS middleware for cross-origin requests

## Installation and Setup

### Prerequisites
- Node.js (for frontend)
- Python 3.8+ (for backend)
- npm or yarn

### Backend Setup
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install fastapi uvicorn pydantic
   ```

3. Start the backend server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will run on `http://localhost:8000`

### Frontend Setup
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   The frontend will run on `http://localhost:3000`

## Usage

1. Open the application in your browser at `http://localhost:3000`
2. Use the toolbar to add nodes to the canvas
3. Drag nodes around and connect them by dragging from output handles to input handles
4. Configure node properties using the configuration panel on the right
5. Click the submit button to validate and process the pipeline
6. The backend will return pipeline statistics and DAG validation results

## API Endpoints

### GET /
Returns server status.

**Response:**
```json
{
  "status": "Backend is running"
}
```

### POST /pipelines/parse
Validates a pipeline and returns statistics.

**Request Body:**
```json
{
  "nodes": [
    {
      "id": "node1",
      "type": "input",
      "data": {...}
    }
  ],
  "edges": [
    {
      "source": "node1",
      "target": "node2"
    }
  ]
}
```

**Response:**
```json
{
  "num_nodes": 2,
  "num_edges": 1,
  "is_dag": true
}
```

## Project Structure

```
├── backend/
│   ├── main.py          # FastAPI server and pipeline logic
│   └── __pycache__/     # Python cache files
├── frontend/
│   ├── public/          # Static assets
│   ├── src/
│   │   ├── components/  # React components
│   │   │   ├── nodes/   # Individual node components
│   │   │   ├── App.js
│   │   │   ├── toolbar.js
│   │   │   ├── ui.js
│   │   │   └── ...
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
└── README.md            # This file
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is part of a technical assessment and is not licensed for public use.</content>
