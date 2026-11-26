"""App FastAPI con los endpoints de la lista de tareas."""
from contextlib import asynccontextmanager

from fastapi import FastAPI, HTTPException, Response, status

from .database import get_connection, init_db
from .models import Status, Todo, TodoCreate, TodoUpdate


@asynccontextmanager
async def lifespan(app: FastAPI):
    init_db()
    yield


app = FastAPI(title="To-Do API", lifespan=lifespan)


def _get_or_404(conn, todo_id: int):
    row = conn.execute("SELECT * FROM todos WHERE id = ?", (todo_id,)).fetchone()
    if row is None:
        raise HTTPException(status_code=404, detail=f"Tarea {todo_id} no encontrada")
    return row


@app.get("/api/todos", response_model=list[Todo])
def list_todos(status: Status | None = None):
    conn = get_connection()
    try:
        if status:
            rows = conn.execute(
                "SELECT * FROM todos WHERE status = ? ORDER BY id", (status,)
            ).fetchall()
        else:
            rows = conn.execute("SELECT * FROM todos ORDER BY id").fetchall()
        return [dict(r) for r in rows]
    finally:
        conn.close()


@app.get("/api/todos/{todo_id}", response_model=Todo)
def get_todo(todo_id: int):
    conn = get_connection()
    try:
        return dict(_get_or_404(conn, todo_id))
    finally:
        conn.close()


@app.post("/api/todos", response_model=Todo, status_code=status.HTTP_201_CREATED)
def create_todo(body: TodoCreate):
    conn = get_connection()
    try:
        with conn:
            cur = conn.execute(
                "INSERT INTO todos (title, description) VALUES (?, ?)",
                (body.title, body.description),
            )
        return dict(_get_or_404(conn, cur.lastrowid))
    finally:
        conn.close()


@app.patch("/api/todos/{todo_id}", response_model=Todo)
def update_todo(todo_id: int, body: TodoUpdate):
    conn = get_connection()
    try:
        _get_or_404(conn, todo_id)
        fields = body.model_dump(exclude_unset=True)
        assignments = ", ".join(f"{col} = ?" for col in fields)
        with conn:
            conn.execute(
                f"UPDATE todos SET {assignments} WHERE id = ?",
                (*fields.values(), todo_id),
            )
        return dict(_get_or_404(conn, todo_id))
    finally:
        conn.close()


@app.delete("/api/todos/{todo_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_todo(todo_id: int):
    conn = get_connection()
    try:
        _get_or_404(conn, todo_id)
        with conn:
            conn.execute("DELETE FROM todos WHERE id = ?", (todo_id,))
        return Response(status_code=status.HTTP_204_NO_CONTENT)
    finally:
        conn.close()
