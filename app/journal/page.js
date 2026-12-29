"use client";
import { useState, useEffect } from 'react';

export default function JournalPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Load journal posts from API
  useEffect(() => {
    const loadPosts = async () => {
      try {
        const response = await fetch('/api/admin/journal');
        if (response.ok) {
          const result = await response.json();
          // Filter only published posts for public view
          const publishedPosts = result.data.filter(post => post.status === 'published');
          setPosts(publishedPosts);
        } else {
          console.error('Failed to load journal posts');
        }
      } catch (error) {
        console.error('Error loading journal posts:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadPosts();
  }, []);
  


  // Admin state (in a real app, this would be authenticated)
  const [isAdmin, setIsAdmin] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [viewingPost, setViewingPost] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    excerpt: "",
    content: "",
    author: "",
    date: "",
    image: "",
    category: ""
  });

  // Toggle admin mode (in a real app, this would be authenticated)
  const toggleAdmin = () => {
    setIsAdmin(!isAdmin);
    setEditingPost(null);
    setViewingPost(null);
  };

  // Format date for display
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // View full post
  const handleViewPost = (post) => {
    setViewingPost(post);
    setEditingPost(null);
  };

  // Edit post
  const handleEdit = (post) => {
    setEditingPost(post.id);
    setViewingPost(null);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      content: post.content,
      author: post.author,
      date: post.date,
      image: post.image,
      category: post.category
    });
  };

  // Handle form input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Save post changes
  const handleSave = (e) => {
    e.preventDefault();
    const updatedPosts = posts.map(post => 
      post.id === editingPost ? {
        ...post,
        title: formData.title,
        excerpt: formData.excerpt,
        content: formData.content,
        author: formData.author,
        date: formData.date,
        image: formData.image,
        category: formData.category
      } : post
    );
    setPosts(updatedPosts);
    setEditingPost(null);
  };

  // Add new post
  const handleAddNew = () => {
    setEditingPost('new');
    setViewingPost(null);
    setFormData({
      title: "",
      excerpt: "",
      content: "",
      author: "",
      date: new Date().toISOString().split('T')[0],
      image: "/about-cars.jpg",
      category: "Cars"
    });
  };

  // Save new post
  const handleSaveNew = (e) => {
    e.preventDefault();
    const newPost = {
      id: Date.now(), // Simple ID generation
      title: formData.title,
      excerpt: formData.excerpt,
      content: formData.content,
      author: formData.author,
      date: formData.date,
      image: formData.image,
      category: formData.category
    };
    setPosts([...posts, newPost]);
    setEditingPost(null);
  };

  // Delete post
  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this post?')) {
      setPosts(posts.filter(post => post.id !== id));
      if (viewingPost && viewingPost.id === id) {
        setViewingPost(null);
      }
    }
  };

  return (
    <main className="min-h-screen bg-black text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div className="text-center md:text-left">
            <h1 className="text-5xl md:text-6xl font-extrabold">Kultur Journal</h1>
            <p className="text-lg text-gray-300 mt-2">
              Our culture goes beyond cars. Read about stance builds, music, and timeless streetwear.
            </p>
          </div>
          <button 
            onClick={toggleAdmin}
            className="px-4 py-2 text-sm border border-gray-500 rounded hover:bg-gray-800 transition"
          >
            {isAdmin ? "Exit Admin Mode" : "Admin Mode"}
          </button>
        </div>

        {isAdmin && !editingPost && !viewingPost && (
          <div className="mb-8">
            <button 
              onClick={handleAddNew}
              className="px-6 py-3 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Add New Post
            </button>
          </div>
        )}

        {viewingPost && (
          <div className="bg-gray-900 p-6 rounded-lg mb-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold">{viewingPost.title}</h2>
              <button 
                onClick={() => setViewingPost(null)}
                className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition"
              >
                Back to Journal
              </button>
            </div>
            
            <div className="mb-4 flex items-center text-gray-400 text-sm">
              <span className="mr-4">By {viewingPost.author}</span>
              <span className="mr-4">{formatDate(viewingPost.date)}</span>
              <span>Category: {viewingPost.category}</span>
            </div>
            
            <div className="mb-8 h-64 overflow-hidden rounded-lg">
              <img 
                src={viewingPost.image} 
                alt={viewingPost.title} 
                className="w-full h-full object-cover"
              />
            </div>
            
            <div className="prose prose-invert max-w-none">
              <p className="text-xl font-semibold text-gray-300 mb-6">{viewingPost.excerpt}</p>
              <div className="text-gray-300 leading-relaxed whitespace-pre-line">
                {viewingPost.content.split('\n').map((paragraph, i) => (
                  <p key={i} className="mb-4">{paragraph}</p>
                ))}
              </div>
            </div>
            
            {isAdmin && (
              <div className="mt-8 flex space-x-4">
                <button 
                  onClick={() => handleEdit(viewingPost)}
                  className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Edit Post
                </button>
                <button 
                  onClick={() => handleDelete(viewingPost.id)}
                  className="px-6 py-2 bg-red-600 text-white rounded hover:bg-red-700 transition"
                >
                  Delete Post
                </button>
              </div>
            )}
          </div>
        )}

        {editingPost === 'new' && (
          <div className="bg-gray-900 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold mb-4">Add New Post</h2>
            <form onSubmit={handleSaveNew} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input 
                  type="text" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-800 rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Excerpt</label>
                <textarea 
                  name="excerpt" 
                  value={formData.excerpt} 
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-800 rounded"
                  rows="2"
                  required
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Content</label>
                <textarea 
                  name="content" 
                  value={formData.content} 
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-800 rounded"
                  rows="10"
                  required
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Author</label>
                  <input 
                    type="text" 
                    name="author" 
                    value={formData.author} 
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-800 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Date</label>
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-800 rounded"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Image Path</label>
                  <input 
                    type="text" 
                    name="image" 
                    value={formData.image} 
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-800 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-800 rounded"
                    required
                  >
                    <option value="Cars">Cars</option>
                    <option value="Music">Music</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Events">Events</option>
                  </select>
                </div>
              </div>
              <div className="flex space-x-4">
                <button 
                  type="submit" 
                  className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                >
                  Save Post
                </button>
                <button 
                  type="button" 
                  onClick={() => setEditingPost(null)}
                  className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {editingPost && editingPost !== 'new' && (
          <div className="bg-gray-900 p-6 rounded-lg mb-8">
            <h2 className="text-2xl font-bold mb-4">Edit Post</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Title</label>
                <input 
                  type="text" 
                  name="title" 
                  value={formData.title} 
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-800 rounded"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Excerpt</label>
                <textarea 
                  name="excerpt" 
                  value={formData.excerpt} 
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-800 rounded"
                  rows="2"
                  required
                ></textarea>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Content</label>
                <textarea 
                  name="content" 
                  value={formData.content} 
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-800 rounded"
                  rows="10"
                  required
                ></textarea>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Author</label>
                  <input 
                    type="text" 
                    name="author" 
                    value={formData.author} 
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-800 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Date</label>
                  <input 
                    type="date" 
                    name="date" 
                    value={formData.date} 
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-800 rounded"
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Image Path</label>
                  <input 
                    type="text" 
                    name="image" 
                    value={formData.image} 
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-800 rounded"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Category</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="w-full px-4 py-2 bg-gray-800 rounded"
                    required
                  >
                    <option value="Cars">Cars</option>
                    <option value="Music">Music</option>
                    <option value="Lifestyle">Lifestyle</option>
                    <option value="Events">Events</option>
                  </select>
                </div>
              </div>
              <div className="flex space-x-4">
                <button 
                  type="submit" 
                  className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
                >
                  Save Changes
                </button>
                <button 
                  type="button" 
                  onClick={() => setEditingPost(null)}
                  className="px-6 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {!viewingPost && !editingPost && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {posts.map(post => (
              <div key={post.id} className="bg-gray-900 rounded-lg shadow-lg text-left overflow-hidden transition-transform hover:scale-[1.02] hover:shadow-xl">
                <div className="h-48 overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-xl md:text-2xl font-bold">{post.title}</h2>
                    <span className="text-xs text-gray-500 bg-gray-800 px-2 py-1 rounded">{post.category}</span>
                  </div>
                  <p className="text-gray-400 mb-4">{post.excerpt}</p>
                  <div className="text-sm text-gray-500 mb-4">
                    {formatDate(post.date)} • By {post.author}
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <button 
                      onClick={() => handleViewPost(post)}
                      className="text-blue-400 hover:text-blue-300 transition"
                    >
                      Read More
                    </button>
                    
                    {isAdmin && (
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => handleEdit(post)}
                          className="p-2 text-blue-400 hover:text-blue-300 transition"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(post.id)}
                          className="p-2 text-red-400 hover:text-red-300 transition"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
