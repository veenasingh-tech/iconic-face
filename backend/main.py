from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session

from database import engine, SessionLocal

from models import (
    Base,
    ModelApplication,
    HireRequest,
    ContactMessage
)

from schemas import (
    ModelApplicationCreate,
    HireRequestCreate,
    ContactMessageCreate
)

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {
        "message": "Iconic Face Backend Running"
    }


# ------------------------
# MODEL APPLICATIONS
# ------------------------

@app.post("/apply-model")
def apply_model(data: ModelApplicationCreate):

    db: Session = SessionLocal()

    new_application = ModelApplication(
        full_name=data.full_name,
        age=data.age,
        gender=data.gender,
        city=data.city,
        email=data.email,
        phone=data.phone,
    )

    db.add(new_application)
    db.commit()

    return {
        "message": "Application submitted successfully"
    }


@app.get("/applications")
def get_applications():

    db = SessionLocal()

    applications = db.query(ModelApplication).all()

    return applications


# ------------------------
# HIRE TALENT
# ------------------------

@app.post("/hire-talent")
def hire_talent(data: HireRequestCreate):

    db = SessionLocal()

    new_request = HireRequest(
        company_name=data.company_name,
        contact_person=data.contact_person,
        email=data.email,
        phone=data.phone,
        shoot_type=data.shoot_type,
        budget=data.budget,
        project_details=data.project_details,
    )

    db.add(new_request)
    db.commit()

    return {
        "message": "Hire request submitted successfully"
    }


@app.get("/hire-requests")
def get_hire_requests():

    db = SessionLocal()

    requests = db.query(HireRequest).all()

    return requests


# ------------------------
# CONTACT MESSAGES
# ------------------------

@app.post("/contact")
def contact(data: ContactMessageCreate):

    db = SessionLocal()

    new_message = ContactMessage(
        name=data.name,
        email=data.email,
        message=data.message
    )

    db.add(new_message)
    db.commit()

    return {
        "message": "Message submitted successfully"
    }


@app.get("/messages")
def get_messages():

    db = SessionLocal()

    messages = db.query(ContactMessage).all()

    return messages


# ------------------------
# DELETE APPLICATION
# ------------------------

@app.delete("/application/{application_id}")
def delete_application(application_id: int):

    db = SessionLocal()

    application = (
        db.query(ModelApplication)
        .filter(ModelApplication.id == application_id)
        .first()
    )

    if not application:
        return {"message": "Application not found"}

    db.delete(application)
    db.commit()

    return {
        "message": "Application deleted successfully"
    }


# ------------------------
# DELETE HIRE REQUEST
# ------------------------

@app.delete("/hire-request/{request_id}")
def delete_hire_request(request_id: int):

    db = SessionLocal()

    request = (
        db.query(HireRequest)
        .filter(HireRequest.id == request_id)
        .first()
    )

    if not request:
        return {"message": "Hire request not found"}

    db.delete(request)
    db.commit()

    return {
        "message": "Hire request deleted successfully"
    }


# ------------------------
# DELETE MESSAGE
# ------------------------

@app.delete("/message/{message_id}")
def delete_message(message_id: int):

    db = SessionLocal()

    message = (
        db.query(ContactMessage)
        .filter(ContactMessage.id == message_id)
        .first()
    )

    if not message:
        return {"message": "Message not found"}

    db.delete(message)
    db.commit()

    return {
        "message": "Message deleted successfully"
    }