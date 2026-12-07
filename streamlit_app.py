from pathlib import Path
import streamlit as st
import streamlit.components.v1 as components

st.set_page_config(
    page_title="La Casa del Buñuelo - Engativá Centro",
    page_icon="🍩",
    layout="wide",
    initial_sidebar_state="collapsed",
)

st.markdown(
    """
    <style>
        #MainMenu, header, footer { visibility: hidden; height: 0; }
        html, body, .stApp { height: 100dvh; overflow: hidden; margin: 0; padding: 0; }
        .block-container { padding: 0 !important; max-width: 100% !important; height: 100dvh; }
        iframe { border: none; width: 100%; height: 100dvh !important; min-height: 480px; display: block; }
    </style>
    """,
    unsafe_allow_html=True,
)

html = (Path(__file__).parent / "index.html").read_text(encoding="utf-8")
components.html(html, height=700, scrolling=True)
