from datetime import date, datetime
from typing import Literal

from pydantic import AliasChoices, BaseModel, ConfigDict, Field


class CourseFields(BaseModel):
    name: str = Field(min_length=1, max_length=160)
    code: str = Field(min_length=1, max_length=32)
    instructor: str = Field(min_length=1, max_length=160)
    description: str = ""


class CourseCreate(CourseFields):
    pass


class CourseRead(CourseFields):
    model_config = ConfigDict(from_attributes=True)

    id: int


Priority = Literal["Low", "Medium", "High"]
TaskStatus = Literal["To Do", "In Progress", "Completed"]


class TaskFields(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: str = ""
    course_id: int = Field(
        validation_alias=AliasChoices("courseId", "course_id"),
        serialization_alias="courseId",
        gt=0,
    )
    due_date: date = Field(
        validation_alias=AliasChoices("dueDate", "due_date"),
        serialization_alias="dueDate",
    )
    priority: Priority = "Medium"
    status: TaskStatus = "To Do"

    model_config = ConfigDict(populate_by_name=True)


class TaskCreate(TaskFields):
    pass


class TaskRead(TaskFields):
    model_config = ConfigDict(from_attributes=True, populate_by_name=True)

    id: int
    updated_at: datetime = Field(
        validation_alias=AliasChoices("updatedAt", "updated_at"),
        serialization_alias="updatedAt",
    )


class TaskStatusUpdate(BaseModel):
    status: TaskStatus


class ProfileFields(BaseModel):
    name: str = Field(min_length=1, max_length=160)
    email: str = Field(min_length=3, max_length=254)
    university: str = Field(min_length=1, max_length=200)
    major: str = Field(min_length=1, max_length=160)


class ProfileRead(ProfileFields):
    model_config = ConfigDict(from_attributes=True)


class ProfileUpdate(ProfileFields):
    pass
