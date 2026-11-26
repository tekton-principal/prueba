"""Panel de control visual (Streamlit) para la API de tareas."""
import os
from html import escape

import requests
import streamlit as st

API = os.environ.get("TODOS_API_URL", "http://127.0.0.1:8000") + "/api/todos"
COLORS = {"done": ("#d4edda", "#155724", "Completada"), "pending": ("#ffe5cc", "#a85400", "Pendiente")}

st.set_page_config(page_title="Panel de tareas", page_icon="📋", layout="wide")
st.title("📋 Panel de tareas")


def call(method: str, url: str = API, **kwargs):
    """Llama a la API; ante un error muestra un mensaje y devuelve None."""
    try:
        r = requests.request(method, url, timeout=5, **kwargs)
        r.raise_for_status()
        return r
    except requests.ConnectionError:
        st.error("No se puede conectar con la API en el puerto 8000. ¿Está corriendo uvicorn?")
    except requests.HTTPError as e:
        st.error(f"Error {e.response.status_code}: {e.response.text}")
    return None


resp = call("GET")
todos = resp.json() if resp else []

pending = sum(t["status"] == "pending" for t in todos)
done = len(todos) - pending
m1, m2, m3 = st.columns(3)
m1.metric("Total", len(todos))
m2.metric("Pendientes", pending)
m3.metric("Completadas", done)

with st.form("nueva", clear_on_submit=True):
    st.subheader("Nueva tarea")
    title = st.text_input("Título")
    description = st.text_area("Descripción")
    if st.form_submit_button("Crear tarea"):
        if not title.strip():
            st.warning("El título es obligatorio.")
        elif call("POST", json={"title": title.strip(), "description": description.strip() or None}):
            st.rerun()

st.subheader("Tareas")
if resp and not todos:
    st.info("No hay tareas todavía.")

if todos:
    h = st.columns([1, 3, 4, 2, 2, 1])
    for col, name in zip(h, ["ID", "Título", "Descripción", "Estado", "", ""]):
        col.markdown(f"**{name}**")

for t in todos:
    bg, fg, label = COLORS[t["status"]]
    cols = st.columns([1, 3, 4, 2, 2, 1], vertical_alignment="center")
    cell = f"background:{bg};color:{fg};padding:6px 10px;border-radius:6px;"
    cols[0].markdown(f"<div style='{cell}'>{t['id']}</div>", unsafe_allow_html=True)
    cols[1].markdown(f"<div style='{cell}'>{escape(t['title'])}</div>", unsafe_allow_html=True)
    cols[2].markdown(f"<div style='{cell}'>{escape(t['description'] or '—')}</div>", unsafe_allow_html=True)
    cols[3].markdown(f"<div style='{cell}font-weight:600'>{label}</div>", unsafe_allow_html=True)
    if t["status"] == "pending":
        if cols[4].button("✔ Completar", key=f"c{t['id']}"):
            if call("PATCH", f"{API}/{t['id']}", json={"status": "done"}):
                st.rerun()
    if cols[5].button("🗑️", key=f"d{t['id']}", help="Eliminar"):
        if call("DELETE", f"{API}/{t['id']}"):
            st.rerun()
