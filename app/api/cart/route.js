import { NextResponse } from 'next/server';

// Mock cart data - in a real app, this would be stored in a database or session
let cartItems = [];

// GET - Fetch cart items
export async function GET() {
  try {
    return NextResponse.json({ success: true, data: cartItems });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch cart items' },
      { status: 500 }
    );
  }
}

// POST - Add item to cart
export async function POST(request) {
  try {
    const body = await request.json();
    const { productId, quantity = 1, size, color } = body;
    
    // Check if item already exists in cart
    const existingItemIndex = cartItems.findIndex(
      item => item.productId === productId && item.size === size && item.color === color
    );
    
    if (existingItemIndex > -1) {
      // Update quantity if item exists
      cartItems[existingItemIndex].quantity += quantity;
    } else {
      // Add new item to cart
      const newItem = {
        id: Date.now(),
        productId,
        quantity,
        size,
        color,
        addedAt: new Date().toISOString()
      };
      cartItems.push(newItem);
    }
    
    return NextResponse.json({ success: true, data: cartItems }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to add item to cart' },
      { status: 500 }
    );
  }
}

// PUT - Update cart item
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, quantity } = body;
    
    const itemIndex = cartItems.findIndex(item => item.id === parseInt(id));
    
    if (itemIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Cart item not found' },
        { status: 404 }
      );
    }
    
    if (quantity <= 0) {
      // Remove item if quantity is 0 or less
      cartItems.splice(itemIndex, 1);
    } else {
      // Update quantity
      cartItems[itemIndex].quantity = quantity;
    }
    
    return NextResponse.json({ success: true, data: cartItems });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update cart item' },
      { status: 500 }
    );
  }
}

// DELETE - Remove item from cart
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const itemIndex = cartItems.findIndex(item => item.id === parseInt(id));
    
    if (itemIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Cart item not found' },
        { status: 404 }
      );
    }
    
    cartItems.splice(itemIndex, 1);
    return NextResponse.json({ success: true, message: 'Item removed from cart successfully' });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to remove item from cart' },
      { status: 500 }
    );
  }
}