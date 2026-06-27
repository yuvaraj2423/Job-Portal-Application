from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.contrib.auth.models import User

from .models import Application, Job
from .models import Application

from .serializers import ( JobsSerializer,RegisterSerializer,ApplicationSerializer )


from .models import Job
from .serializers import JobsSerializer
from .models import UserProfile
from django.contrib.auth import authenticate
from .models import Resume
from .serializers import ResumeSerializer

@api_view(["PUT"])
def edit_job(request, job_id):

    try:
        job = Job.objects.get(id=job_id)

    except Job.DoesNotExist:
        return Response(
            {"message": "Job not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = JobsSerializer(
        job,
        data=request.data,
        partial=True
    )

    if serializer.is_valid():
        serializer.save()

        return Response(
            {"message": "Job Updated Successfully"}
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )


@api_view(['GET'])
def hello_api(request):
    return Response({"message":"hello from Django API"})
 
@api_view(['POST'])
def register_user(request):

    serializer = RegisterSerializer(
        data=request.data
    )

    if serializer.is_valid():

        user = serializer.save()

        UserProfile.objects.create(
            user=user,
            role="user"
        )

        return Response(
            {"message": "User Registered Successfully"},
            status=status.HTTP_201_CREATED
        )

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )

 
from backendend.models import UserProfile

# @api_view(['GET','POST'])
# def basic_login(request):
    
    

#     username = request.data.get('username')
#     password = request.data.get('password')

#     try:

#         user = User.objects.get(
#             username=username,
#             password=password
#         )

#         profile = UserProfile.objects.get(
#             user=user
#         )

#         return Response({
#             "user_id": user.id,
#             "username": user.username,
#             "role": profile.role,
#             "message": "Login Successful"
#         })

#     except User.DoesNotExist:

#         return Response(
#             {"message": "Invalid Credentials"},
#             status=status.HTTP_400_BAD_REQUEST
#         )

# @api_view(['POST'])
# def basic_login(request):

#     username = request.data.get("username")
#     password = request.data.get("password")

#     user = authenticate(
#         username=username,
#         password=password
#     )

#     if user is not None:

#         profile = UserProfile.objects.get(user=user)

#         return Response({
#             "user_id": user.id,
#             "username": user.username,
#             "role": profile.role,
#             "message": "Login Successful"
#         })

#     return Response(
#         {"message": "Invalid Credentials"},
#         status=status.HTTP_400_BAD_REQUEST
#     )

@api_view(['POST'])
def basic_login(request):

    username = request.data.get("username")
    password = request.data.get("password")

    user = authenticate(
        username=username,
        password=password
    )

    if user:

        profile = UserProfile.objects.get(user=user)

        return Response({
            "user_id": user.id,
            "username": user.username,
            "role": profile.role,
            "message": "Login Successful"
        })

    return Response(
        {"message": "Invalid Credentials"},
        status=status.HTTP_400_BAD_REQUEST
    )
    
@api_view(['GET'])
def job_list(request):
    jobs = Job.objects.all()
    serializer = JobsSerializer(jobs, many=True)
    return Response(serializer.data)
 
 

@api_view(['POST'])
def apply_job(request):

    print("REQUEST DATA:", request.data)

    serializer = ApplicationSerializer(data=request.data)

    if serializer.is_valid():

        serializer.save()

        return Response(
            {"message": "Application Submitted"},
            status=status.HTTP_201_CREATED
        )

    print("SERIALIZER ERRORS:", serializer.errors)

    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )

        
# @api_view(["GET"])
# def my_applications(request, user_id):

#     applications = Application.objects.filter(
#         applicant_id=user_id
#     )

#     data = []

#     for app in applications:

#         data.append({
#             "id": app.id,
#             "job_title": app.job.title,
#             "company": app.job.company,
#             "location": app.job.location,
#             "salary": app.job.salary_range,
#             "applied_on": app.applied_on
#         })

#     return Response(data)


@api_view(["GET"])
def my_applications(request, user_id):

    applications = Application.objects.filter(
        applicant_id=user_id
    )

    data = []

    for app in applications:

        data.append({
            "id": app.id,
            "job_title": app.job.title,
            "company": app.job.company,
            "location": app.job.location,
            "salary": app.job.salary_range,
            "status": app.status,
            "applied_on": app.applied_on,
        })

    return Response(data)

@api_view(["POST"])
def create_job(request):

    serializer = JobsSerializer(data=request.data)

    if serializer.is_valid():
        serializer.save()
        return Response(
            {"message": "Job Created Successfully"},
            status=status.HTTP_201_CREATED
        )
    print(serializer.errors)
    return Response(
        serializer.errors,
        status=status.HTTP_400_BAD_REQUEST
    )
    

@api_view(["DELETE"])
def delete_job(request, job_id):

    try:
        job = Job.objects.get(id=job_id)

    except Job.DoesNotExist:
        return Response(
            {"message": "Job not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    job.delete()

    return Response(
        {"message": "Job Deleted Successfully"},
        status=status.HTTP_200_OK
    )
    

@api_view(["GET"])
def admin_stats(request):

    return Response({
        "total_jobs": Job.objects.count(),
        "total_users": User.objects.count(),
        "total_applications": Application.objects.count()
    })
    
@api_view(["GET"])
def recent_applications(request):

    applications = Application.objects.all().order_by("-applied_on")

    data = []

    for app in applications:

        data.append({
            "id": app.id,
            "applicant": app.applicant.username,
            "job_title": app.job.title,
            "company": app.job.company,
            "applied_on": app.applied_on,
        })

    return Response(data)

@api_view(["GET"])
def job_details(request, job_id):

    try:
        job = Job.objects.get(id=job_id)

    except Job.DoesNotExist:

        return Response(
            {"message": "Job not found"},
            status=status.HTTP_404_NOT_FOUND
        )

    serializer = JobsSerializer(job)

    return Response(serializer.data)


@api_view(["PUT"])
def update_application_status(
    request,
    application_id
):

    try:

        application = Application.objects.get(
            id=application_id
        )

    except Application.DoesNotExist:

        return Response(
            {"message": "Application not found"},
            status=404
        )

    application.status = request.data.get(
        "status"
    )

    application.save()

    return Response({
        "message":
        "Status Updated Successfully"
    })


# @api_view(["POST"])
# def upload_resume(request):

#     user_id = request.data.get("user")

#     try:
#         user = User.objects.get(id=user_id)

#     except User.DoesNotExist:

#         return Response(
#             {"message": "User not found"},
#             status=status.HTTP_404_NOT_FOUND
#         )

#     resume_file = request.FILES.get("resume")

#     if not resume_file:

#         return Response(
#             {"message": "Resume file required"},
#             status=status.HTTP_400_BAD_REQUEST
#         )

#     Resume.objects.create(
#         user=user,
#         resume=resume_file
#     )

#     return Response(
#         {"message": "Resume Uploaded Successfully"}
#     )
 
@api_view(["POST"])
def upload_resume(request):

    serializer = ResumeSerializer(
        data=request.data
    )

    if serializer.is_valid():

        serializer.save()

        return Response(
            {"message": "Resume Uploaded"}
        )

    return Response(
        serializer.errors,
        status=400
    )