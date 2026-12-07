/** @type {import('next').NextConfig} */
const nextConfig = {
  rewrites: async () => {
    return [
      {
        source: "/api/py/:path*",
        destination:
          process.env.NODE_ENV === "development"
            ? "http://127.0.0.1:8000/api/py/:path*"
            : "/api/",
      },
    ];
  },
  // Rewrites are not chained, so in production a rewrite of /docs to
  // /api/py/docs never reaches the FastAPI function and returns a 404.
  // Redirecting lets the /api/py/:path* rewrite above handle the request.
  redirects: async () => {
    return [
      {
        source: "/docs",
        destination: "/api/py/docs",
        permanent: false,
      },
      {
        source: "/openapi.json",
        destination: "/api/py/openapi.json",
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
