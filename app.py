
"""
Coffee Rating Application
VirtualWorks Full Stack Development Internship - Task 3
"""

import os
import sqlite3
from contextlib import closing
from pathlib import Path

from flask import Flask, jsonify

HERE = Path(__file__).parent
DB_PATH = HERE / "coffee.db"

app = Flask(__name__)


def get_db():
    conn = sqlite3.connect(DB_PATH, timeout=10)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    with closing(get_db()) as conn, conn:
        conn.executescript(
            (HERE / "schema.sql").read_text(encoding="utf-8")
        )


@app.get("/")
def home():
    return app.send_static_file("index.html")


# GET API - Retrieve all coffee items
@app.get("/items")
def list_items():
    with closing(get_db()) as conn:
        rows = conn.execute(
            "SELECT id, name, votes FROM items ORDER BY votes DESC"
        ).fetchall()

    return jsonify([
        {
            "id": row["id"],
            "name": row["name"],
            "votes": row["votes"]
        }
        for row in rows
    ])


# POST API - Vote for a coffee
@app.post("/items/<int:item_id>/vote")
def vote(item_id):

    with closing(get_db()) as conn, conn:

        cursor = conn.execute(
            "UPDATE items SET votes = votes + 1 WHERE id = ?",
            (item_id,)
        )

        # Check whether the coffee item exists
        if cursor.rowcount == 0:
            return jsonify({"error": "Coffee item not found"}), 404

        # Retrieve updated coffee details
        row = conn.execute(
            "SELECT id, name, votes FROM items WHERE id = ?",
            (item_id,)
        ).fetchone()

        return jsonify({
            "id": row["id"],
            "name": row["name"],
            "votes": row["votes"]
        })


# Initialize database
init_db()


if __name__ == "__main__":
    app.run(
        debug=True,
        port=int(os.environ.get("PORT", "5000"))
    )
