const API_URL = 'http://localhost:7070';

export const fetchPosts = async () => {
  const response = await fetch(`${API_URL}/posts`);
  return response.json();
};

export const fetchPostById = async (id) => {
  const response = await fetch(`${API_URL}/posts/${id}`);
  const data = await response.json();
  return data.post;
};

export const createPost = async (content) => {
  await fetch(`${API_URL}/posts`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: 0, content }),
  });
};

export const updatePost = async (id, content) => {
  await fetch(`${API_URL}/posts/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ id, content }),
  });
};

export const deletePost = async (id) => {
  await fetch(`${API_URL}/posts/${id}`, {
    method: 'DELETE',
  });
};
