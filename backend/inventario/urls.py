from django.urls import path
from .views import ProductList, ProductoDetail

urlpatterns = [
    path('', ProductList.as_view(), name='product_list'),
    path('<int:pk>/', ProductoDetail.as_view(), name='product_detail'),
]