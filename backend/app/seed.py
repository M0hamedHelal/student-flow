from datetime import date, datetime

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from .models import Course, Profile, Task


COURSE_SEEDS = [
    ("Database Systems", "CS301", "Dr. Ahmed", "Relational databases and SQL"),
    ("Operating Systems", "CS305", "Dr. Mona", "Processes, memory and scheduling"),
    ("Software Engineering", "CS310", "Dr. Khaled", "Requirements, design and testing"),
    ("Human Computer Interaction", "CS320", "Dr. Sara", "Usability and interface design"),
]

TASK_SEEDS = [
    ("Database Assignment 1", "Solve SQL questions", 0, "2026-12-15", "High", "In Progress", "2026-12-09T14:30:00"),
    ("ER Diagram Project", "Design the ER diagram", 0, "2026-12-22", "Medium", "To Do", "2026-12-08T10:00:00"),
    ("Process Scheduling Lab", "Implement Round Robin", 1, "2026-12-12", "High", "To Do", "2026-12-07T09:15:00"),
    ("Memory Management Report", "Paging and segmentation", 1, "2026-12-05", "Medium", "In Progress", "2026-12-06T18:45:00"),
    ("SRS Document", "Write the requirements", 2, "2026-12-18", "High", "In Progress", "2026-12-10T08:20:00"),
    ("UML Diagrams", "Class and sequence diagrams", 2, "2026-12-02", "Low", "Completed", "2026-12-02T20:00:00"),
    ("Usability Test Report", "Test with 5 users", 3, "2026-12-25", "Medium", "To Do", "2026-12-04T12:10:00"),
    ("Wireframes", "Low-fidelity wireframes", 3, "2026-12-01", "Medium", "Completed", "2026-12-01T16:00:00"),
]


def seed_initial_data(db: Session) -> None:
    if db.scalar(select(func.count()).select_from(Course)) == 0:
        courses = [
            Course(name=name, code=code, instructor=instructor, description=description)
            for name, code, instructor, description in COURSE_SEEDS
        ]
        db.add_all(courses)
        db.flush()

        db.add_all(
            [
                Task(
                    title=title,
                    description=description,
                    course_id=courses[course_index].id,
                    due_date=date.fromisoformat(due_date),
                    priority=priority,
                    status=status,
                    updated_at=datetime.fromisoformat(updated_at),
                )
                for title, description, course_index, due_date, priority, status, updated_at in TASK_SEEDS
            ]
        )

    if db.get(Profile, 1) is None:
        db.add(
            Profile(
                id=1,
                name="Student Name",
                email="student@university.edu",
                university="Cairo University",
                major="Computer Science",
            )
        )

    db.commit()
