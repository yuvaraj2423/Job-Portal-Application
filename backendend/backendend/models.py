from django.db import models
from django.contrib.auth.models import User

 

class Job(models.Model):
    title=models.CharField(max_length=200)
    description=models.TextField()
    company=models.CharField(max_length=100)
    location=models.CharField(max_length=200)
    salary_range=models.CharField(max_length=60, blank=True)
    posted_on=models.DateField(auto_now_add=True)
    created_by=models.ForeignKey(User, on_delete=models.CASCADE)
   
    
class Application(models.Model):
    
    STATUS_CHOICES = (
        ('pending', 'Pending'),
        ('shortlisted','Shortlisted'),
        ('rejected','Rejected'),
        ('hired','Hired'),
        
    )
    
    job=models.ForeignKey(Job, on_delete=models.CASCADE)
    applicant=models.ForeignKey(User, on_delete=models.CASCADE)
    status=models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    applied_on=models.DateTimeField(auto_now_add=True)
    resume = models.FileField(upload_to='resumes/',null=True,blank=True)
    
    
class UserProfile(models.Model):

    user = models.OneToOneField(
        User,
        on_delete=models.CASCADE
    )

    role = models.CharField(
        max_length=20,
        default="user"
    )


class Resume(models.Model):

    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE
    )

    resume = models.FileField(
        upload_to="resumes/"
    )

    uploaded_on = models.DateTimeField(
        auto_now_add=True
    )

    def __str__(self):
        return self.user.username