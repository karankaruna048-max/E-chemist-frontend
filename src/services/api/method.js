// api/method.js

const headers = {
    'Content-Type': 'application/json',
  };
  
  export async function get(endpoint) {
    const response = await fetch(endpoint, {
      method: 'GET',
      headers,
    });
    return response.json();
  }
  
  export async function post(endpoint, body) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers,
      body: JSON.stringify(body),
    });
    return response.json();
  }
  
  export async function patch(endpoint, body) {
    const response = await fetch(endpoint, {
      method: 'PATCH',
      headers,
      body: JSON.stringify(body),
    });
    return response.json();
  }
  