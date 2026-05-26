from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User
from django.contrib.auth import authenticate
from .serializers import RegisterSerializer


@api_view(['POST'])
def register(request):

    print("DATA:", request.data)
    serializer = RegisterSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()

        return Response({
            "message":"User Registered Successfully"
        }, status=status.HTTP_201_CREATED)

    print("Errors", serializer.errors)

    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# LOGIN
@api_view(['POST'])
def login(request):

    email = request.data.get("email")
    password = request.data.get("password")

    # check email exists or not
    try:
        user_obj = User.objects.get(email=email)

    except User.DoesNotExist:

        return Response(
            {
                "error": "Email does not exist"
            },
            status=status.HTTP_400_BAD_REQUEST
        )

    # authenticate checks HASHED password automatically
    user = authenticate(
        username=user_obj.username,
        password=password
    )

    if user is not None:

        return Response(
            {
                "message": "Login Successful",
                "user_id": user.id,
                "username": user.username,
                "email": user.email
            },
            status=status.HTTP_200_OK
        )

    return Response(
        {
            "error": "Invalid Password"
        },
        status=status.HTTP_400_BAD_REQUEST
    )