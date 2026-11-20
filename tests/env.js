// Test credentials are read from environment variables (see .env.example).
// No credentials are stored in the repository.

function requireEnv(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy .env.example to .env and fill in the values.`
    );
  }
  return value;
}

module.exports = {
  doctor: () => ({
    email: requireEnv('DOCTOR_EMAIL'),
    password: requireEnv('DOCTOR_PASSWORD'),
  }),
  patient: () => ({
    email: requireEnv('PATIENT_EMAIL'),
    password: requireEnv('PATIENT_PASSWORD'),
  }),
};
