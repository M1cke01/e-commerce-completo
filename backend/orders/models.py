from django.db import models
from inventario.models import Producto

class Order(models.Model):
    PAYMENT_METHODS = [
        ("card", "Tarjeta"),
        ("paypal", "PayPal"),
        ("cash", "Efectivo"),
    ]

    direccion = models.CharField(max_length=250)
    payment_method = models.CharField(max_length=10, choices=PAYMENT_METHODS)
    created_at = models.DateTimeField(auto_now_add=True)

class OrderItem(models.Model):
    order = models.ForeignKey(Order, related_name='items', on_delete=models.CASCADE)
    product = models.ForeignKey(Producto, on_delete=models.CASCADE)
    quantity = models.PositiveIntegerField(default=1)
    precio = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return f"Order #{self.id} - {self.product.nombre} x {self.quantity} - {self.precio}"
