from django import forms

class ProfileForm(forms.Form):
    name = forms.CharField()
    email = forms.EmailField(required=True)
    phone = forms.CharField(required=False)
    age = forms.IntegerField(min_value=18, max_value=60)
    password = forms.CharField(widget=forms.PasswordInput())