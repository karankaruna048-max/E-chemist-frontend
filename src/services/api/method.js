// api/method.js

const headers = {
    'Content-Type': 'application/json',
  };
  
  export async function get(endpoint, queryParams = {}) {
    const url = new URL(endpoint);
    Object.keys(queryParams).forEach(key => url.searchParams.append(key, queryParams[key]));
    const response = await fetch(url, {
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
  