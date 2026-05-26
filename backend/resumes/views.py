from django.http import JsonResponse
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from django.contrib.auth.models import User

from .models import Resume
from .serializers import ResumeSerializer


# SAVE RESUME
@api_view(['POST'])
def save_resume(request):
    print(request.data)

    try:

        user_id = request.data.get("user")
        user = User.objects.get(id=user_id)

        resume = Resume.objects.create(
            user=user,
            title=request.data.get("title"),
            template=request.data.get("template"),
            personal=request.data.get("personal"),
            experience=request.data.get("experience"),
            education=request.data.get("education"),
            skills=request.data.get("skills")
        )

        serializer = ResumeSerializer(resume)

        return Response(
            serializer.data,
            status=status.HTTP_201_CREATED
        )

    except Exception as e:

        return Response(
            {"error": str(e)},
            status=status.HTTP_400_BAD_REQUEST
        )


# GET USER RESUMES
@api_view(['GET'])
def get_user_resumes(request, user_id):

    resumes = Resume.objects.filter(user=user_id)
    serializer = ResumeSerializer(resumes, many=True)
    return Response(serializer.data)
    

# Delete Resume
@api_view(['DELETE'])
def delete_resume(request, id):

    try:

        resume = Resume.objects.get(id=id)
        resume.delete()

        return Response({
            "message": "Resume Deleted"
        })

    except Resume.DoesNotExist:

        return Response({
            "error": "Resume Not Found"
        }, status=404)
    

# Get Resume by ID
@api_view(['GET'])
def get_resume(request, id):

    try:

        resume = Resume.objects.get(id=id)

        return JsonResponse({

            "id": resume.id,
            "title": resume.title,
            "template": resume.template,
            "personal": resume.personal,
            "experience": resume.experience,
            "education": resume.education,
            "skills": resume.skills,
            "updated_at": resume.updated_at

        })

    except Resume.DoesNotExist:
        return JsonResponse(
            {"error": "Resume not found"},
            status=404
        )
    
@api_view(['PUT'])
def update_resume(request, id):

    try:
        resume = Resume.objects.get(id=id)
        resume.personal = request.data.get("personal")
        resume.experience = request.data.get("experience")
        resume.education = request.data.get("education")
        resume.skills = request.data.get("skills")
        resume.template = request.data.get("template")
        resume.save()

        return Response({
            "message": "Resume Updated"
        })

    except Resume.DoesNotExist:

        return Response({
            "error": "Resume not found"
        }, status=404)