"""
URL configuration for backendend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/6.0/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path
from backendend.views import create_job
from backendend.views import apply_job,  basic_login, hello_api, job_list, register_user, my_applications, create_job
from backendend.views import edit_job
from backendend.views import delete_job
from backendend.views import my_applications
from backendend.views import admin_stats
from backendend.views import recent_applications
from backendend.views import job_details
from backendend.views import update_application_status
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

from django.conf import settings
from django.conf.urls.static import static
from backendend.views import upload_resume

urlpatterns = [
    path('admin/', admin.site.urls),
    path("token/", TokenObtainPairView.as_view()),
    path("token/refresh/", TokenRefreshView.as_view()),
    path("hello/", hello_api),
    path("register/", register_user),
    path("login/", basic_login),
    path("jobs/", job_list),
    path("apply/",apply_job),
    path("my-applications/<int:user_id>/", my_applications),
    path("create-job/", create_job),
    path("edit-job/<int:job_id>/",edit_job),
    path("delete-job/<int:job_id>/",delete_job),
    path("admin-stats/",admin_stats),
    path("recent-applications/", recent_applications),
    path("job-details/<int:job_id>/",job_details),
    path("update-application-status/<int:application_id>/",update_application_status),
    path("upload-resume/", upload_resume),
]

if settings.DEBUG:
    urlpatterns += static(
        settings.MEDIA_URL,
        document_root=settings.MEDIA_ROOT
    )


 
# from django.contrib import admin
# from django.urls import path

# from backendend.views import (
#     hello_api,
#     register_user,
#     basic_login,
#     job_list,
#     apply_job,
#     my_applications,
#     create_job,
#     edit_job,
#     delete_job,
# )

# from rest_framework_simplejwt.views import (
#     TokenObtainPairView,
#     TokenRefreshView,
# )

# urlpatterns = [

#     # Admin
#     path("admin/", admin.site.urls),

#     # JWT Authentication
#     path("token/", TokenObtainPairView.as_view()),
#     path("token/refresh/", TokenRefreshView.as_view()),

#     # User APIs
#     path("hello/", hello_api),
#     path("register/", register_user),
#     path("login/", basic_login),

#     # Job APIs
#     path("jobs/", job_list),
#     path("create-job/", create_job),
#     path("edit-job/<int:job_id>/", edit_job),
#     path("delete-job/<int:job_id>/", delete_job),

#     # Application APIs
#     path("apply/", apply_job),
#     path("my-applications/<int:user_id>/", my_applications),

# ]