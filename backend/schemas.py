from pydantic import BaseModel

class ModelApplicationCreate(BaseModel):
    full_name: str
    age: int
    gender: str
    city: str
    email: str
    phone: str


class HireRequestCreate(BaseModel):
    company_name: str
    contact_person: str
    email: str
    phone: str
    shoot_type: str
    budget: str
    project_details: str


class ContactMessageCreate(BaseModel):
    name: str
    email: str
    message: str