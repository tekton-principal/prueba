"""Interfaz Streamlit para la API de tareas (consume http://127.0.0.1:8000)."""
import os

import httpx
import streamlit as st

API = os.environ.get("TODOS_API_URL", "http://127.0.0.1:8000") + "/api/todos"

st.set_page_config(page_title="Lista de tareas", page_icon="✅")
st.title("✅ Lista de tareas")


def call(method: str, url: str = API, **kwargs):
    """Llama a la API y devuelve la respuesta; muestra un error amable si falla."""
    try:
        r = httpx.request(method, url, timeout=5, **kwargs)
        r.raise_for_status()
        return r
    except httpx.ConnectError:
        st.error("No se puede conectar con la API. ¿Está corriendo uvicorn en el puerto 8000?")
    except httpx.HTTPStatusError as e:
        st.error(f"Error {e.response.status_code}: {e.response.text}")
    return None


with st.form("nueva", clear_on_submit=True):
    title = st.text_input("Título")
    description = st.text_area("Descripción (opcional)")
    if st.form_submit_button("Añadir tarea") and title.strip():
        if call("POST", json={"title": title.strip(), "description": description or None}):
            st.rerun()

filtro = st.radio("Mostrar", ["todas", "pending", "done"], horizontal=True)
resp = call("GET", params={"status": filtro} if filtro != "todas" else None)
todos = resp.json() if resp else []

if resp and not todos:
    st.info("No hay tareas.")

for t in todos:
    c1, c2, c3 = st.columns([6, 2, 1])
    done = t["status"] == "done"
    c1.markdown(f"~~{t['title']}~~" if done else f"**{t['title']}**")
    if t["description"]:
        c1.caption(t["description"])
    if c2.button("Reabrir" if done else "Completar", key=f"s{t['id']}"):
        call("PATCH", f"{API}/{t['id']}", json={"status": "pending" if done else "done"})
        st.rerun()
    if c3.button("🗑️", key=f"d{t['id']}"):
        call("DELETE", f"{API}/{t['id']}")
        st.rerun()
