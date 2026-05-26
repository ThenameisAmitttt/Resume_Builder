from django.db import models
from django.contrib.auth.models import User




class Resume(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="resumes"
    )

    title = models.CharField(max_length=200)

    template = models.CharField(max_length=50, default="modern")

    personal = models.JSONField(default=dict)

    experience = models.JSONField(default=list)

    education = models.JSONField(default=list)

    skills = models.JSONField(default=list)

    created_at = models.DateTimeField(auto_now_add=True)

    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
    