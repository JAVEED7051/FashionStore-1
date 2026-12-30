from django.http import HttpResponse
from django.shortcuts import render,redirect
from django.contrib.auth import authenticate,login as auth_login,logout
from django.views.decorators.http import require_POST
from django.contrib.auth.models import User
from .forms import ProfileForm






def profile_view(request):
    profile_form = ProfileForm()
    print(list(profile_form))
    return render(request, 'my_profile.html',{'form':profile_form})







def signup_view(request):

    if request.user.is_authenticated:
        return redirect('products')

    if request.method == 'POST':
        un = request.POST.get('username','').strip()
        pwd = request.POST.get('password')

        if (un and pwd and not User.objects.filter(username=un).exists()):
            User.objects.create_user(username=un, password=pwd)
            return redirect('login')

    return render(request, 'signup.html')
























def login(request):
    if(request.method=="GET"):
        return render(request,'login.html')
    
    elif(request.method=="POST"):
        un=request.POST.get("username")
        pwd=request.POST.get("password")
        # print(un,pwd)
        user=authenticate(request,username=un,password=pwd)
        # if(user is not None):
        #     return redirect("products")
        # else:
        #     return render(request,"login.html")
        
        if user is not None:
            auth_login(request, user)
            return redirect("products")

        return render(request, 'login.html', {
            'error': 'Invalid username or password'
        })
        
    





@require_POST
def logout_view(request):
    logout(request)
    return redirect("login")



def home(request):
    return render(request,'index.html')

def products(request):
    return render(request,'products.html')

def orders(request):
    return render(request,'orders.html')

def profile(request):
    return render(request,'profile.html')

def watches(request):
    return render(request,'watches.html')



