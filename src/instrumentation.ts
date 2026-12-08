export async function register() {
  const { getConfig } = await import("@/server/config");
  getConfig();
}
