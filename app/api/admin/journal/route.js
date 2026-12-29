import { NextResponse } from 'next/server';

// Mock data - in a real app, this would come from a database
let journalPosts = [
  {
    id: 1,
    title: 'The Rise of Stance Culture in South Africa',
    content: 'Stance culture has been growing rapidly in South Africa, with enthusiasts modifying their cars to achieve the perfect fitment...',
    excerpt: 'Exploring the growing stance culture movement in South Africa and its impact on automotive enthusiasts.',
    author: 'KULTURE Team',
    publishDate: '2024-01-15',
    image: '/journal-1.jpg',
    tags: ['stance', 'culture', 'south-africa'],
    status: 'published'
  },
  {
    id: 2,
    title: 'Music Meets Motors: The Perfect Blend',
    content: 'At KULTURE, we believe that music and modified cars go hand in hand. The rhythm of a perfectly tuned engine...',
    excerpt: 'Discovering the connection between automotive culture and music in the stance community.',
    author: 'KULTURE Team',
    publishDate: '2024-01-20',
    image: '/journal-2.jpg',
    tags: ['music', 'cars', 'lifestyle'],
    status: 'published'
  },
  {
    id: 3,
    title: 'Building Your First Stance Setup',
    content: 'Getting into stance culture can be overwhelming for beginners. Here\'s our guide to building your first setup...',
    excerpt: 'A comprehensive guide for newcomers to stance culture and car modification.',
    author: 'KULTURE Team',
    publishDate: '2024-02-01',
    image: '/journal-3.jpg',
    tags: ['guide', 'beginner', 'stance'],
    status: 'draft'
  }
];

// GET - Fetch all journal posts
export async function GET() {
  try {
    return NextResponse.json({ success: true, data: journalPosts });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to fetch journal posts' },
      { status: 500 }
    );
  }
}

// POST - Create new journal post
export async function POST(request) {
  try {
    const body = await request.json();
    const newPost = {
      id: journalPosts.length + 1,
      ...body,
      publishDate: new Date().toISOString().split('T')[0],
      author: 'KULTURE Team'
    };
    journalPosts.push(newPost);
    return NextResponse.json({ success: true, data: newPost }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to create journal post' },
      { status: 500 }
    );
  }
}

// PUT - Update journal post
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id } = body;
    const postIndex = journalPosts.findIndex(post => post.id === parseInt(id));
    
    if (postIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Journal post not found' },
        { status: 404 }
      );
    }
    
    journalPosts[postIndex] = { ...journalPosts[postIndex], ...body };
    return NextResponse.json({ success: true, data: journalPosts[postIndex] });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to update journal post' },
      { status: 500 }
    );
  }
}

// DELETE - Delete journal post
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    const postIndex = journalPosts.findIndex(post => post.id === parseInt(id));
    
    if (postIndex === -1) {
      return NextResponse.json(
        { success: false, error: 'Journal post not found' },
        { status: 404 }
      );
    }
    
    journalPosts.splice(postIndex, 1);
    return NextResponse.json({ success: true, message: 'Journal post deleted successfully' });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: 'Failed to delete journal post' },
      { status: 500 }
    );
  }
}