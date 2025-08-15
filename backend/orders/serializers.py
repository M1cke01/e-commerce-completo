from rest_framework import serializers
from .models import Order, OrderItem
from inventario.models import Producto

class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source = 'product.nombre', read_only=True)
    product_price = serializers.DecimalField(source = 'product.precio', max_digits=20, decimal_places=2, read_only=True)
    product = serializers.PrimaryKeyRelatedField(queryset=Producto.objects.all())

    class Meta:
        model = OrderItem
        fields = ['product', 'quantity', 'product_name', 'product_price']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, write_only=True)
    order_items = OrderItemSerializer(source='items', many=True, read_only=True)

    class Meta:
        model = Order
        fields = ['id', 'direccion', 'payment_method', 'created_at', 'items', 'order_items']

    def create(self, validated_data):
        items_data = validated_data.pop('items')
        order = Order.objects.create(**validated_data)
        for item_data in items_data:
            product = item_data['product']
            OrderItem.objects.create(
                order=order,
                product=product,
                quantity=item_data['quantity'],
                precio=product.precio
            )
        return order
