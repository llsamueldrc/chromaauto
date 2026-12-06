import { describe, expect, it } from "vitest";
import { hashPassword, verifyPassword } from "../src/lib/password";

describe("hashPassword", () => {
  it("genera un hash scrypt con salt aleatorio", async () => {
    const primero = await hashPassword("ClaveSegura#2026");
    const segundo = await hashPassword("ClaveSegura#2026");

    expect(primero).toMatch(/^scrypt\$\d+\$\d+\$\d+\$[0-9a-f]+\$[0-9a-f]+$/);
    expect(primero).not.toBe(segundo);
  });

  it("verifica la contraseña correcta", async () => {
    const hash = await hashPassword("ClaveSegura#2026");
    await expect(verifyPassword("ClaveSegura#2026", hash)).resolves.toBe(true);
  });

  it("rechaza una contraseña incorrecta", async () => {
    const hash = await hashPassword("ClaveSegura#2026");
    await expect(verifyPassword("ClaveIncorrecta#2026", hash)).resolves.toBe(
      false,
    );
  });

  it("rechaza hashes malformados o parámetros fuera de rango", async () => {
    await expect(verifyPassword("x", "no-es-un-hash")).resolves.toBe(false);
    await expect(
      verifyPassword("x", "scrypt$9999999999$8$1$salt$deadbeef"),
    ).resolves.toBe(false);
  });
});
