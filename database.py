from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.ext.declarative import declarative_base
# SQLALCHEMY_DATABASE_URL = "sqlite:///./todosapp.db"
# SQLALCHEMY_DATABASE_URL = "postgresql://postgres:boodi1234@localhost:5432/TodoApplicationDatabase"
SQLALCHEMY_DATABASE_URL = "postgresql://todo_app_postgress_s067_user:Ku3qoZLFe3nEAPPI5qfKzufzjS4L0mW5@dpg-dcc35sc0916s73eh1b9g-a/todo_app_postgress_s067" 


# engine = create_engine(
#     SQLALCHEMY_DATABASE_URL, connect_args={"check_same_thread": False})
engine = create_engine(
    SQLALCHEMY_DATABASE_URL)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()