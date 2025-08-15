# orders/admin.py
from django.contrib import admin
from .models import Order, OrderItem

class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ('product', 'quantity', 'precio')
    def product_name(self, obj):
        return obj.product.nombre
    def product_price(self, obj):
        return obj.product.precio

class OrderAdmin(admin.ModelAdmin):
    list_display = ('id', 'direccion', 'payment_method', 'created_at')
    inlines = [OrderItemInline]

admin.site.register(Order, OrderAdmin)
