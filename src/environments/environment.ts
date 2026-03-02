export const environment = {
  production: false,
  apiGateway: 'http://localhost:9090',
  endpoints: {
    register: '/api/v1.0/blogsite/user/register',
    login: '/api/v1.0/blogsite/user/login',
    addBlog: '/api/v1.0/blogsite/user/blogs/add',
    deleteBlog: '/api/v1.0/blogsite/user/delete',
    getUserBlogs: '/api/v1.0/blogsite/user/getall',
    getBlogsByCategory: '/api/v1.0/blogsite/blogs/info',
    getBlogsByDateRange: '/api/v1.0/blogsite/blogs/get'
  }
};
