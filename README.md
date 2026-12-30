# TAP Fashion -- Fashion Store Web Application

A Django-based fashion store web application with user authentication, a
database-backed product catalogue, and dedicated shopping pages for
different product categories. The frontend uses HTML, CSS, and
JavaScript to provide category browsing, promotional sliders, product
filtering, search, sorting, and add-to-bag interactions.

> **Project status:** This is a learning/demo e-commerce application.
> User authentication and product catalogue functionality are
> implemented, but a complete checkout, payment gateway, and
> order-placement workflow are not currently implemented.

## Features

### User authentication

-   User signup with a username and password.
-   Login using Django's built-in authentication system.
-   Logout through a POST request.
-   The main product listing is protected and redirects unauthenticated
    users to the login page.

### Product catalogue and database

-   Product records are stored using Django models and MySQL.
-   Product information includes title, description, price, stock
    quantity, and thumbnail URL.
-   Customer and Order models are defined.
-   The product listing displays product images, prices, and stock
    availability.

### Shopping categories

Dedicated pages are available for: - Watches - Shoes - T-shirts -
Jeans - Accessories

The category pages contain product cards, promotional sections, and
category-specific styling. The accessories page presents tech and
everyday accessories.

### Frontend interactions

Depending on the category page, JavaScript provides: - Automatic
promotional/banner sliders with navigation controls. - Product category
filters. - Product search. - Product sorting (where available). -
Add-to-bag interactions saved in browser `localStorage` on supported
category pages. - Product-count updates and empty-search messages. -
Image error/fallback handling on selected pages.

The cart data is stored in the browser and is not connected to a
server-side checkout or order-processing system.

## Technology Stack

  Layer                       Technologies
  --------------------------- -------------------------
  Backend                     Python, Django
  Frontend                    HTML5, CSS3, JavaScript
  Database                    MySQL
  Authentication              Django Authentication
  Database access             Django ORM
  Static assets               Django static files
  Python database driver      mysqlclient
  Additional Python package   requests

## Project Structure

``` text
fashionstore/
│
├── manage.py
│
├── fashionstore/
│   ├── __init__.py
│   ├── asgi.py
│   ├── settings.py
│   ├── urls.py
│   ├── views.py
│   ├── forms.py
│   └── wsgi.py
│
├── products/
│   ├── migrations/
│   │   ├── 0001_initial.py
│   │   ├── 0002_product.py
│   │   └── 0003_order.py
│   ├── static/
│   │   ├── accessories.css
│   │   ├── accessories.js
│   │   ├── jeans.css
│   │   ├── jeans.js
│   │   ├── navbar.css
│   │   ├── sales.css
│   │   ├── shoes.css
│   │   ├── shoes.js
│   │   ├── style.css
│   │   ├── tshirts.css
│   │   ├── tshirts.js
│   │   ├── watches.css
│   │   └── watches.js
│   ├── templates/
│   │   ├── accessories.html
│   │   ├── jeans.html
│   │   ├── products.html
│   │   ├── products_layout.html
│   │   ├── sales.html
│   │   ├── shoes.html
│   │   ├── tshirts.html
│   │   └── watches.html
│   ├── admin.py
│   ├── apps.py
│   ├── models.py
│   ├── tests.py
│   ├── urls.py
│   └── views.py
│
├── static/
│   ├── fashion.css
│   ├── footer.css
│   └── login.css
│
└── templates/
    ├── index.html
    ├── layouts.html
    ├── login.html
    ├── my_profile.html
    ├── orders.html
    ├── profile.html
    └── signup.html
```

## Database Models

The `products` application defines three models:

### Customer

Stores a customer's name and unique email address.

### Product

Stores: - `title` - `description` - `price` - `stock` - `thumbnail`
(URL)

### Order

Stores: - Customer reference - Product reference - Quantity - Order
creation timestamp

The Customer, Product, and Order models are defined in
`products/models.py`. Product and Customer are registered in the Django
admin. The presence of the Order model does not mean that a complete
order checkout flow is implemented.

## Installation and Setup

### 1. Clone the repository

``` bash
git clone https://github.com/JAVEED7051/FashionStore-1.git
cd FashionStore-1
```

### 2. Create a virtual environment

**Windows PowerShell:**

``` powershell
py -m venv .venv
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, you can run the environment's Python
directly or adjust the local PowerShell execution policy according to
your machine's security requirements.

### 3. Install dependencies

The repository does not currently include a `requirements.txt` file.
Install the packages used by the project:

``` bash
python -m pip install --upgrade pip
pip install Django==5.2.20 mysqlclient==2.3.2 requests==2.34.2
```

The project settings and migration files were inspected against Django
5.2.x. The versions above reflect the packages present in the supplied
project environment.

### 4. Configure MySQL

Make sure the MySQL server is installed and running.

Create the database:

``` sql
CREATE DATABASE fashionstore;
```

Open:

``` text
fashionstore/settings.py
```

Update the `DATABASES` configuration with your own MySQL username and
password:

``` python
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.mysql',
        'NAME': 'fashionstore',
        'USER': 'your_mysql_username',
        'PASSWORD': 'your_mysql_password',
        'HOST': '127.0.0.1',
        'PORT': '3306',
    }
}
```

Do not commit real database passwords or other credentials to a public
repository. For a production deployment, move sensitive settings into
environment variables.

### 5. Apply database migrations

From the directory containing `manage.py`, run:

``` bash
python manage.py migrate
```

This creates the Django authentication tables and the application tables
defined by the migrations.

### 6. Create an administrator account (optional)

``` bash
python manage.py createsuperuser
```

Follow the prompts to create the admin account.

### 7. Start the development server

``` bash
python manage.py runserver
```

Open the application in your browser:

``` text
http://127.0.0.1:8000/
```

## Application URLs

  URL                        Purpose
  -------------------------- -----------------------------------
  `/`                        Home page
  `/signup/`                 User registration
  `/login/`                  User login
  `/logout/`                 User logout (POST request)
  `/products/`               Login-protected product catalogue
  `/products/watches/`       Watches category
  `/products/shoes/`         Shoes category
  `/products/tshirts/`       T-shirts category
  `/products/jeans/`         Jeans category
  `/products/accessories/`   Accessories category
  `/products/sales/`         Sales page
  `/orders/`                 Orders placeholder page
  `/profile/`                Profile page
  `/my_profile/`             Profile form example
  `/admin/`                  Django administration

## Adding Products

The main product listing reads product records from the database. You
can add Product records through the Django admin:

1.  Start the development server.
2.  Open `http://127.0.0.1:8000/admin/`.
3.  Sign in using the superuser account.
4.  Open the Products section.
5.  Add a product with its title, description, price, stock quantity,
    and thumbnail URL.

The main catalogue is database-backed. The individual category pages
currently contain product content in their HTML templates rather than
loading all category products from the Product database model.

## Notes and Current Limitations

-   MySQL is configured as the database backend in `settings.py`; a
    running MySQL server and valid credentials are required.
-   The category-page add-to-bag interactions use browser `localStorage`
    on supported pages. They are not a persistent, user-account-based
    cart.
-   The Order model exists, but order creation, checkout, payment
    processing, and order history are not implemented as a complete
    workflow.
-   The profile form is currently rendered as a form example; profile
    updates are not implemented.
-   The `tests.py` file does not yet contain application test cases.
-   Some navigation and promotional elements are frontend placeholders.
-   Product images on category pages use externally hosted image URLs,
    so those images require an internet connection.

## Security Before Deployment

This project is configured for local development (`DEBUG = True`) and
contains a development secret key and database settings in
`settings.py`. Before deploying publicly:

-   Set `DEBUG = False`.
-   Configure `ALLOWED_HOSTS`.
-   Replace the exposed development `SECRET_KEY`.
-   Load credentials from environment variables.
-   Use HTTPS and review Django's deployment security checklist.
-   Do not use development database credentials in production.

## Future Improvements

Potential next steps for turning this demo into a full e-commerce
application: - Connect category product pages to database records. -
Build a persistent cart using Django sessions or database models. -
Implement checkout and order creation. - Add payment gateway
integration. - Implement customer profile editing and order history. -
Add automated tests and a dependency lock/requirements file.

## Author

**JAVEED7051**

GitHub Repository:
[FashionStore-1](https://github.com/JAVEED7051/FashionStore-1)
