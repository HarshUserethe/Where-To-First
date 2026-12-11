export const LOGIN_IP_RATE_LIMIT = {
  limit: 10,
  windowMs: 15 * 60 * 1000,
};

export const LOGIN_EMAIL_RATE_LIMIT = {
  limit: 5,
  windowMs: 15 * 60 * 1000,
};

export const REGISTER_IP_RATE_LIMIT = {
  limit: 5,
  windowMs: 60 * 60 * 1000,
};
