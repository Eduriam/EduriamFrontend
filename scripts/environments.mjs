export const environments = {
  stage: { frontend: "https://app.stage.eduriam.com", api: "https://api-stage.eduriam.com" },
  production: { frontend: "https://app.eduriam.com", api: "https://api.eduriam.com" },
};

export function getEnvironment(name) {
  const environment = environments[name];
  if (!environment) throw new Error("Choose stage or production");
  return environment;
}
