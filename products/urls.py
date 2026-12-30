from django.contrib import admin
from django.urls import path,include
from . import views

urlpatterns = [

    path('',views.products_listing,name="products"),
    path("sales/",views.new_sales),
    path('watches/',views.watches_new),
    path('shoes/',views.shoes_new),
    path('tshirts/', views.tshirts_new),
    path('jeans/', views.jeans),
    path('accessories/',views.accessories),
    
    

]
