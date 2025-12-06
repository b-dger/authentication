import Hapi from '@hapi/hapi';
import jwt from 'hapi-auth-jwt2';
import "dotenv/config";

const init = async () => {

  const server = Hapi.server({
    port: 3000,
    host: 'localhost'
  });

  // 1. Register the plugin
  await server.register({
    plugin: jwt
  });

  const SECRET_KEY = process.env.JWT_SECRET;

  // 2. Register the JWT auth strategy
  server.auth.strategy("jwt", "jwt", {
    key: SECRET_KEY,

    verify: {
      algorithms: ['HS256']
    },

    urlKey: false,
    cookieKey: false,

    validate: async (decoded, request, h) => {
      return {
        isValid: true,
        credentials: {
          ...decoded,
          scope: decoded.roles
        }
      };
    }
  });

  // GET — optional auth
  server.route({
    method: "GET",
    path: "/",
    options: {
      auth: {
        mode: "optional",
        strategy: "jwt"
      }
    },
    handler: (request, h) => {
      return {
        message: "GET route (optional auth)",
        credentials: request.auth.credentials || null
      };
    }
  });

  // POST — admin required
  server.route({
    method: "POST",
    path: "/admin",
    options: {
      auth: {
        strategy: "jwt",
        scope: ["admin"]
      }
    },
    handler: (request, h) => {
      return {
        message: "POST admin route",
        credentials: request.auth.credentials
      };
    }
  });

  // PUT — admin required
  server.route({
    method: "PUT",
    path: "/admin",
    options: {
      auth: {
        strategy: "jwt",
        scope: ["admin"]
      }
    },
    handler: (request, h) => {
      return {
        message: "PUT admin route",
        credentials: request.auth.credentials
      };
    }
  });

  await server.start();
  console.log("Server running at:", server.info.uri);
};

init();
