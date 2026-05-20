from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database import engine, SessionLocal
import models
import schemas

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Home Route
@app.get("/")
def home():
    return {"message": "Student Management API"}

# Add Student
@app.post("/students")
def add_student(student: schemas.StudentCreate):

    db = SessionLocal()

    try:

        new_student = models.Student(
            name=student.name,
            age=student.age,
            course=student.course
        )

        db.add(new_student)
        db.commit()
        db.refresh(new_student)

        return {
            "success": True,
            "message": "Student added successfully"
        }

    except Exception as e:

        return {
            "success": False,
            "message": str(e)
        }

    finally:
        db.close()

# Get Students
@app.get("/students")
def get_students():

    db = SessionLocal()

    students = db.query(models.Student).all()

    db.close()

    return students

# Delete Student
@app.delete("/students/{student_id}")
def delete_student(student_id: int):

    db = SessionLocal()

    student = db.query(models.Student).filter(
        models.Student.id == student_id
    ).first()

    if student:
        db.delete(student)
        db.commit()

    db.close()

    return {"message": "Student deleted"}