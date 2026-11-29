import { InternalServerError } from "infra/errors.js";

const avaliableFeatures = [
  //user
  "create:user",
  "read:user",
  "read:user:self",
  "update:user",
  "update:user:others",

  //session
  "create:session",
  "read:session",
  "update:session",
  "read:activation_token",

  //migration
  "read:migration",
  "create:migration",

  //status
  "read:status",
  "read:status:all",
];

function can(user, feature, resource) {
  validateUser(user);
  validateFeature(feature);

  let authorized = false;

  if (user.features.includes(feature)) {
    authorized = true;
  }

  if (feature === "update:user" && resource) {
    authorized = false;

    if (user.id === resource.id || can(user, "update:user:others", resource)) {
      authorized = true;
    }
  }

  return authorized;
}

function filterOutput(user, feature, resource) {
  validateUser(user);
  validateFeature(feature);
  validateResource(resource);

  const output = {};
  if (feature === "read:user") {
    output.id = resource.id;
    output.username = resource.username;
    output.features = resource.features;
    output.created_at = resource.created_at;
    output.updated_at = resource.updated_at;
  }

  if (feature === "read:user:self") {
    if (user.id === resource.id) {
      return {
        id: resource.id,
        username: resource.username,
        email: resource.email,
        features: resource.features,
        created_at: resource.created_at,
        updated_at: resource.updated_at,
      };
    }
  }

  if (feature === "create:session") {
    return {
      id: resource.id,
      token: resource.token,
      user_id: resource.user_id,
      expires_at: resource.expires_at,
      created_at: resource.created_at,
      updated_at: resource.updated_at,
    };
  }

  if (feature === "read:session") {
    return {
      id: resource.id,
      token: resource.token,
      user_id: resource.user_id,
      expires_at: resource.expires_at,
      created_at: resource.created_at,
      updated_at: resource.updated_at,
    };
  }

  if (feature === "read:activation_token") {
    return {
      id: resource.id,
      user_id: resource.user_id,
      used_at: resource.used_at,
      expires_at: resource.expires_at,
      created_at: resource.created_at,
      updated_at: resource.updated_at,
    };
  }

  if (feature === "read:migration") {
    return resource.map((migration) => ({
      path: migration.path,
      name: migration.name,
      timestamp: migration.timestamp,
    }));
  }

  if (feature === "read:status") {
    const database = {
      max_connections: resource.dependencies.database.max_connections,
      opened_connections: resource.dependencies.database.opened_connections,
    };

    if (can(user, "read:status:all")) {
      database.version = resource.dependencies.database.version;
    }

    return {
      updated_at: resource.updated_at,
      dependencies: {
        database,
      },
    };
  }

  return output;
}

function validateUser(user) {
  if (!user || !user.features) {
    throw new InternalServerError({
      cause: "É necessário fornecer `user` no model `authorization`.",
    });
  }
}

function validateFeature(feature) {
  if (!feature || !avaliableFeatures.includes(feature)) {
    throw new InternalServerError({
      cause:
        "É necessário fornecer uma `feature` válido no model `authorization`.",
    });
  }
}

function validateResource(resource) {
  if (!resource) {
    throw new InternalServerError({
      cause:
        "É necessário fornecer uma `resource` em `filterOutput` no model `authorization`.",
    });
  }
}

const autorization = {
  can,
  filterOutput,
  validateUser,
  validateFeature,
  validateResource,
};

export default autorization;
