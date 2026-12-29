import { NextResponse } from 'next/server';

// Mock orders data - in a real app, this would be stored in a database
let orders = [
  {
    id: 1,
    orderNumber: 'KUL-2024-001',
    customerEmail: 'customer@example.com',
    customerName: 'John Doe',
    items: [
      {
        productId: 1,
        productName: 'KULTURE Classic Hoodie',
        quantity: 1,
        price: 799,
        size: 'L',
        color: 'Black'
      }
    ],
    subtotal: 799,
    shipping: 99,
    total: 898,
    status: 'pending',
    shippingAddress: {
      street: '123 Main St',
      city: 'Cape Town',
      province: 'Western Cape',
      postalCode: '8001',
      country: 'South Africa'
    },
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:30:00Z'
  }
];

// GET - Fetch all orders (admin) or user orders
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const customerEmail = searchParams.get('customerEmail');
    
    let filteredOrders = orders;
    
    if (customerEmail) {
      // Filter orders for specific customer
      filteredOrders = orders.filter(order => order.customerEmail === customerEmail);
    }
    
    return NextResponse.json({ success: true, data: filteredOrders });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

// POST - Create new order
export async function POST(request) {
  try {
    const body = await request.json();
    const { 
      customerEmail, 
      customerName, 
      items, 
      shippingAddress,
      paymentMethod = 'card'
    } = body;
    
    // Calculate totals
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 1000 ? 0 : 99; // Free shipping over R1000
    const total = subtotal + shipping;
    
    const newOrder = {
      id: orders.length + 1,
      orderNumber: `KUL-${new Date().getFullYear()}-${String(orders.length + 1).padStart(3, '0')}`,
      customerEmail,
      customerName,
      items,
      subtotal,
      shipping,
      total,
      status: 'pending',
      paymentMethod,
      shippingAddress,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    orders.push(newOrder);
    
    return NextResponse.json({ success: true, data: newOrder }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create order' },
      { status: 500 }
    );
  }
}

// PUT - Update order status
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, status, trackingNumber } = body;
    
    const orderIndex = orders.findIndex(order => order.id === parseInt(id));
    
    if (orderIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Order not found' },
        { status: 404 }
      );
    }
    
    // Update order
    orders[orderIndex] = {
      ...orders[orderIndex],
      status,
      trackingNumber,
      updatedAt: new Date().toISOString()
    };
    
    return NextResponse.json({ success: true, data: orders[orderIndex] });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update order' },
      { status: 500 }
    );
  }
}

// DELETE - Cancel order (only if pending)
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const orderIndex = orders.findIndex(order => order.id === parseInt(id));
    
    if (orderIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Order not found' },
        { status: 404 }
      );
    }
    
    const order = orders[orderIndex];
    
    if (order.status !== 'pending') {
      return NextResponse.json(
        { success: false, error: 'Cannot cancel order that is not pending' },
        { status: 400 }
      );
    }
    
    // Update status to cancelled instead of deleting
    orders[orderIndex] = {
      ...order,
      status: 'cancelled',
      updatedAt: new Date().toISOString()
    };
    
    return NextResponse.json({ success: true, message: 'Order cancelled successfully' });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to cancel order' },
      { status: 500 }
    );
  }
}