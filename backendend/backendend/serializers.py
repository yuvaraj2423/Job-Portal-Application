# from rest_framework import serializers

# from django.contrib.auth.models import User 

# from .models import Job,  Application

# # class RegisterSerializer(serializers.ModelSerializer):
# #     email = serializers.EmailField(required=True)
# #     class Meta:
# #         model = User
# #         fields = ['username','email','password']
        
# # class JobsSerializer(serializers.ModelSerializer):
    
    
# #     class Meta:
# #         model = Job
# #         fields = "__all__"
        
# # class ApplicationSerializer(serializers.ModelSerializer):
# #     # applicant = serializers.StringRelatedField()
    
# #     class Meta:
# #         model = Application
# #         fields = "__all__"
        
        
 

# class RegisterSerializer(serializers.ModelSerializer):

#     email = serializers.EmailField(required=True)

#     class Meta:
#         model = User
#         fields = ['username', 'email', 'password']

#     def create(self, validated_data):

#         user = User.objects.create_user(
#             username=validated_data['username'],
#             email=validated_data['email'],
#             password=validated_data['password']
#         )

#         return user




from rest_framework import serializers
from django.contrib.auth.models import User

from .models import Job, Application

from .models import Resume


class RegisterSerializer(serializers.ModelSerializer):

    email = serializers.EmailField(required=True)

    class Meta:
        model = User
        fields = ["username", "email", "password"]

    def create(self, validated_data):

        user = User.objects.create_user(
            username=validated_data["username"],
            email=validated_data["email"],
            password=validated_data["password"]
        )

        return user


class JobsSerializer(serializers.ModelSerializer):

    class Meta:
        model = Job
        fields = "__all__"


class ApplicationSerializer(serializers.ModelSerializer):

    class Meta:
        model = Application
        fields = "__all__"
        
class ResumeSerializer(serializers.ModelSerializer):

    class Meta:
        model = Resume
        fields = "__all__"