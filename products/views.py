from django.shortcuts import render
from django.shortcuts import render
import requests
from .models import Product
from django.contrib.auth.decorators import login_required

def new_sales(request):
    return render(request,'sales.html')





@login_required(login_url="login")
def products_listing(request):
    
    #for 4th shoes here
    # products=Product.objects.all()
    
    #putting the last "shoes" in the output
    products = list(Product.objects.all())
    products.sort(key=lambda product: product.title == "Shoes")
    data_from_database={"products":products}

    return render(request, 'products.html', data_from_database)

















# def products_listing(request):
#     url = "https://dummyjson.com/products/category/mens-shirts"

#     response = requests.get(url, timeout=10)
#     response.raise_for_status()

#     data = response.json()
#     # items = data["products"]

#     # items = []

#     # p = {'products': items}

#     return render(request, 'products.html', data)
























# def products_listing(request):

#     items = [
#         {
#             'title': 'Black T-Shirt',
#             'price': 799,
#             'brand': 'TAP Fashion',
#             'description': 'Soft everyday cotton',
#             'stock': 12,
#             'thumbnail': 'products/black-tshirt.jpg'
#         },
#         {
#             'title': 'Blue Denim Jeans',
#             'price': 1499,
#             'brand': 'TAP Fashion',
#             'description': 'Relaxed straight fit',
#             'stock': 13,
#             'thumbnail': 'products/blue-jeans.jpg'
#         },
#         {
#             'title': 'White Sneakers',
#             'price': 1999,
#             'brand': 'TAP Fashion',
#             'description': 'Minimal lace-up design',
#             'stock': 14,
#             'thumbnail': 'products/white-sneakers.jpg'
#         },
#         {
#             'title': 'Beige Hoodie',
#             'price': 1299,
#             'brand': 'TAP Fashion',
#             'description': 'Comfortable casual hoodie',
#             'stock': 10,
#             'thumbnail': 'products/beige-hoodie.jpg'
#         },
#         {
#             'title': 'Black Jacket',
#             'price': 2499,
#             'brand': 'TAP Fashion',
#             'description': 'Premium casual jacket',
#             'stock': 8,
#             'thumbnail': 'products/black-jacket.jpg'
#         },
#         {
#             'title': 'Linen Shirt',
#             'price': 1199,
#             'brand': 'TAP Fashion',
#             'description': 'Lightweight linen shirt',
#             'stock': 0,
#             'thumbnail': 'products/linen-shirt.jpg'
#         },
#         {
#             'title': 'Cotton Kurta',
#             'price': 999,
#             'brand': 'TAP Fashion',
#             'description': 'Traditional cotton kurta',
#             'stock': 11,
#             'thumbnail': 'products/cotton-kurta.jpg'
#         },
#         {
#             'title': 'Pleated Skirt',
#             'price': 1099,
#             'brand': 'TAP Fashion',
#             'description': 'Elegant pleated design',
#             'stock': 9,
#             'thumbnail': 'products/pleated-skirt.jpg'
#         },
#         {
#             'title': 'Classic Sunglasses',
#             'price': 899,
#             'brand': 'TAP Fashion',
#             'description': 'Classic everyday sunglasses',
#             'stock': 20,
#             'thumbnail': 'products/sunglasses.jpg'
#         }
#     ]

#     p = {'products': items}

#     return render(request, 'products.html', p)



































def shoes_new(request):
    return render(request,'shoes.html')

def watches_new(request):
    return render(request,'watches.html')

def tshirts_new(request):
    return render(request,'tshirts.html')


def jeans(request):
    return render(request,'jeans.html')


def accessories(request):
    return render(request,'accessories.html')