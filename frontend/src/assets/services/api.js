// src/services/api.js

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001/api';

// Helper para las peticiones HTTP
const fetchAPI = async (endpoint, options = {}) => {
  const token = localStorage.getItem('authToken');
  
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }),
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    if (!response.ok) {
      throw new Error(`Error ${response.status}: ${response.statusText}`);
    }
    
    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// Servicio de Autenticación
export const authService = {
  login: async (username, password) => {
    return await fetchAPI('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    });
  },

  register: async (userData) => {
    return await fetchAPI('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  verifyToken: async () => {
    return await fetchAPI('/auth/verify');
  },

  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
  }
};

// Servicio de Usuarios
export const userService = {
  getAll: async () => {
    return await fetchAPI('/users');
  },

  getById: async (id) => {
    return await fetchAPI(`/users/${id}`);
  },

  create: async (userData) => {
    return await fetchAPI('/users', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  update: async (id, userData) => {
    return await fetchAPI(`/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(userData),
    });
  },

  delete: async (id) => {
    return await fetchAPI(`/users/${id}`, {
      method: 'DELETE',
    });
  }
};

// Servicio de Productos
export const productService = {
  getAll: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    return await fetchAPI(`/products?${queryParams}`);
  },

  getById: async (id) => {
    return await fetchAPI(`/products/${id}`);
  },

  create: async (productData) => {
    return await fetchAPI('/products', {
      method: 'POST',
      body: JSON.stringify(productData),
    });
  },

  update: async (id, productData) => {
    return await fetchAPI(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(productData),
    });
  },

  delete: async (id) => {
    return await fetchAPI(`/products/${id}`, {
      method: 'DELETE',
    });
  },

  search: async (term) => {
    return await fetchAPI(`/products/search?q=${encodeURIComponent(term)}`);
  }
};

// Servicio de Movimientos
export const movementService = {
  getAll: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    return await fetchAPI(`/movements?${queryParams}`);
  },

  getById: async (id) => {
    return await fetchAPI(`/movements/${id}`);
  },

  create: async (movementData) => {
    return await fetchAPI('/movements', {
      method: 'POST',
      body: JSON.stringify(movementData),
    });
  },

  getTypes: async () => {
    return await fetchAPI('/movements/types');
  }
};

// Servicio de Dashboard/Estadísticas
export const dashboardService = {
  getStats: async () => {
    return await fetchAPI('/dashboard/stats');
  },

  getKpis: async () => {
    return await fetchAPI('/dashboard/kpis');
  },

  getReports: async (filters = {}) => {
    const queryParams = new URLSearchParams(filters).toString();
    return await fetchAPI(`/reports?${queryParams}`);
  },

  generateReport: async (reportType, filters = {}) => {
    return await fetchAPI('/reports/generate', {
      method: 'POST',
      body: JSON.stringify({ reportType, filters }),
    });
  }
};

// Servicio de Configuración
export const configService = {
  backup: async () => {
    return await fetchAPI('/config/backup');
  },

  restore: async (backupData) => {
    return await fetchAPI('/config/restore', {
      method: 'POST',
      body: JSON.stringify(backupData),
    });
  },

  getSystemInfo: async () => {
    return await fetchAPI('/config/system-info');
  }
};