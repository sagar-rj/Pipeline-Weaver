from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Dict, Any

app = FastAPI()


# CORS Configuration

origins = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Data Models

class PipelineData(BaseModel):
    nodes: List[Dict[str, Any]]
    edges: List[Dict[str, Any]]

# Helper Function: DAG Check
# Uses Depth-First Search (DFS) to detect cycles

def is_dag(nodes, edges) -> bool:

    adj_list = {node['id']: [] for node in nodes}
    for edge in edges:
        source = edge['source']
        target = edge['target']

        if source in adj_list:
            adj_list[source].append(target)

    state = {node['id']: 0 for node in nodes}

    def has_cycle(node_id):
        state[node_id] = 1

        for neighbor in adj_list.get(node_id, []):
            if state.get(neighbor) == 1:
                return True
            if state.get(neighbor) == 0:
                if has_cycle(neighbor):
                    return True

        state[node_id] = 2
        return False

    for node in nodes:
        if state[node['id']] == 0:
            if has_cycle(node['id']):
                return False

    return True


# Endpoints
@app.get('/')
def read_root():
    return {'status': 'Backend is running'}

@app.post('/pipelines/parse')
def parse_pipeline(pipeline: PipelineData):
    # Calculate counts
    num_nodes = len(pipeline.nodes)
    num_edges = len(pipeline.edges)

    # Check if graph is a Directed Acyclic Graph (DAG)
    is_dag_result = is_dag(pipeline.nodes, pipeline.edges)

    # Return expected JSON format
    return {
        'num_nodes': num_nodes,
        'num_edges': num_edges,
        'is_dag': is_dag_result,
    }
