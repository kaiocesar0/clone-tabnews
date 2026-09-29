function can(user, feature) {
  let authorized = false;

  if (user.features.includes(feature)) {
    authorized = true;
  }

  return authorized;
}

const autorization = {
  can,
};

export default autorization;
