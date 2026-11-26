"""Modelos Pydantic para validación de entradas y salidas."""
from typing import Literal

from pydantic import BaseModel, Field, model_validator

Status = Literal["pending", "done"]


class TodoCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    description: str | None = None


class TodoUpdate(BaseModel):
    title: str | None = Field(default=None, min_length=1, max_length=200)
    description: str | None = None
    status: Status | None = None

    @model_validator(mode="after")
    def at_least_one_field(self):
        if not self.model_fields_set:
            raise ValueError("Debes enviar al menos un campo a actualizar")
        if "title" in self.model_fields_set and self.title is None:
            raise ValueError("title no puede ser null")
        if "status" in self.model_fields_set and self.status is None:
            raise ValueError("status no puede ser null")
        return self


class Todo(BaseModel):
    id: int
    title: str
    description: str | None
    status: Status
