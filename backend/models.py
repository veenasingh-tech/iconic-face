from sqlalchemy import Column, Integer, String
from database import Base

class ModelApplication(Base):
    __tablename__ = "model_applications"

    id = Column(Integer, primary_key=True, index=True)

    full_name = Column(String)
    age = Column(Integer)
    gender = Column(String)

    city = Column(String)
    email = Column(String)

    phone = Column(String)


class HireRequest(Base):
    __tablename__ = "hire_requests"

    id = Column(Integer, primary_key=True, index=True)

    company_name = Column(String)
    contact_person = Column(String)

    email = Column(String)
    phone = Column(String)

    shoot_type = Column(String)
    budget = Column(String)

    project_details = Column(String)


class ContactMessage(Base):
    __tablename__ = "contact_messages"

    id = Column(Integer, primary_key=True, index=True)

    name = Column(String)
    email = Column(String)
    message = Column(String)