# env llm_bridge for backend llm_app.py

micromamba create -n llm_bridge python=3.11 -y
micromamba activate llm_bridge
micromamba install flask -y
pip install langchain-core langchain-community
