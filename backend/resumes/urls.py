from django.urls import path
from .views import save_resume, get_user_resumes, delete_resume, get_resume, update_resume

urlpatterns = [
    path('save/', save_resume),
    path('user/<int:user_id>/', get_user_resumes),
    path('delete/<int:id>/', delete_resume),
    path('<int:id>/', get_resume),
    path('update/<int:id>/', update_resume),
]

