import pytest
from fastapi.testclient import TestClient

from src.main import app


@pytest.fixture
def client(tmp_path, monkeypatch):
    monkeypatch.setenv("TODOS_DB_PATH", str(tmp_path / "test.db"))
    with TestClient(app) as c:
        yield c


def create(client, title="Comprar pan", description=None):
    return client.post("/api/todos", json={"title": title, "description": description})


def test_create_todo(client):
    r = create(client, description="integral")
    assert r.status_code == 201
    assert r.json() == {"id": 1, "title": "Comprar pan", "description": "integral", "status": "pending"}


def test_create_todo_validation_error(client):
    assert client.post("/api/todos", json={"title": ""}).status_code == 422
    assert client.post("/api/todos", json={}).status_code == 422


def test_list_todos(client):
    create(client, "A")
    create(client, "B")
    r = client.get("/api/todos")
    assert r.status_code == 200
    assert [t["title"] for t in r.json()] == ["A", "B"]


def test_list_todos_filter_by_status(client):
    create(client, "A")
    create(client, "B")
    client.patch("/api/todos/2", json={"status": "done"})
    assert [t["title"] for t in client.get("/api/todos?status=pending").json()] == ["A"]
    assert [t["title"] for t in client.get("/api/todos?status=done").json()] == ["B"]
    assert client.get("/api/todos?status=otro").status_code == 422


def test_get_todo(client):
    create(client)
    r = client.get("/api/todos/1")
    assert r.status_code == 200
    assert r.json()["title"] == "Comprar pan"


def test_get_todo_not_found(client):
    r = client.get("/api/todos/999")
    assert r.status_code == 404
    assert "999" in r.json()["detail"]


def test_update_todo(client):
    create(client)
    r = client.patch("/api/todos/1", json={"title": "Comprar leche", "status": "done"})
    assert r.status_code == 200
    body = r.json()
    assert body["title"] == "Comprar leche"
    assert body["status"] == "done"


def test_update_todo_errors(client):
    create(client)
    assert client.patch("/api/todos/1", json={}).status_code == 422
    assert client.patch("/api/todos/1", json={"status": "x"}).status_code == 422
    assert client.patch("/api/todos/999", json={"title": "x"}).status_code == 404


def test_delete_todo(client):
    create(client)
    assert client.delete("/api/todos/1").status_code == 204
    assert client.get("/api/todos/1").status_code == 404
    assert client.delete("/api/todos/1").status_code == 404
