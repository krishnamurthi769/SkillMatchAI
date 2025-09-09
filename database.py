import sqlite3
from typing import List, Dict, Any
import json
import os

class Database:
    def __init__(self, db_path: str = "pathfinder.db"):
        self.db_path = db_path
        self.init_db()
    
    def init_db(self):
        """Initialize the database with required tables"""
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS analyses (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
                input_data TEXT,
                output_data TEXT
            )
        ''')
        
        conn.commit()
        conn.close()
    
    def log_analysis(self, input_data: Dict[Any, Any], output_data: Dict[Any, Any]):
        """Log an analysis request and response"""
        conn = sqlite3.connect(self.db_path)
        cursor = conn.cursor()
        
        cursor.execute('''
            INSERT INTO analyses (input_data, output_data)
            VALUES (?, ?)
        ''', (json.dumps(input_data), json.dumps(output_data)))
        
        conn.commit()
        conn.close()
    
    def get_recent_analyses(self, limit: int = 10) -> List[Dict[Any, Any]]:
        """Get recent analyses"""
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        cursor = conn.cursor()
        
        cursor.execute('''
            SELECT id, timestamp, input_data, output_data
            FROM analyses
            ORDER BY timestamp DESC
            LIMIT ?
        ''', (limit,))
        
        rows = cursor.fetchall()
        conn.close()
        
        return [{
            'id': row['id'],
            'timestamp': row['timestamp'],
            'input_data': json.loads(row['input_data']),
            'output_data': json.loads(row['output_data'])
        } for row in rows]

# Global database instance
db = Database()