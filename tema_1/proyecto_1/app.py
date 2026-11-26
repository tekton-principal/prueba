"""Interfaz Streamlit para la calculadora."""
import streamlit as st

from src.calculator import add, subtract, multiply, divide

st.set_page_config(page_title="Calculadora", page_icon="🧮")
st.title("🧮 Calculadora")

col_a, col_b = st.columns(2)
a = col_a.number_input("Primer valor", value=0.0, format="%f")
b = col_b.number_input("Segundo valor", value=0.0, format="%f")

operaciones = {
    "➕ Sumar": ("+", add),
    "➖ Restar": ("−", subtract),
    "✖️ Multiplicar": ("×", multiply),
    "➗ Dividir": ("÷", divide),
}

cols = st.columns(len(operaciones))
for col, (etiqueta, (simbolo, funcion)) in zip(cols, operaciones.items()):
    if col.button(etiqueta, use_container_width=True):
        try:
            resultado = funcion(a, b)
            st.session_state["resultado"] = f"{a:g} {simbolo} {b:g} = {resultado:g}"
            st.session_state.pop("error", None)
        except ValueError:
            st.session_state["error"] = (
                "No se puede dividir por cero. Prueba con otro segundo valor."
            )
            st.session_state.pop("resultado", None)

if "error" in st.session_state:
    st.warning(st.session_state["error"], icon="⚠️")
elif "resultado" in st.session_state:
    st.markdown(f"## {st.session_state['resultado']}")
