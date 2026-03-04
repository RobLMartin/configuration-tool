import { createCookie } from "react-router";
import { createTypedCookie } from "remix-utils/typed-cookie";
import { z } from "zod";

const cookie = createCookie("color-scheme", {
  path: "/",
  sameSite: "lax",
  httpOnly: true,
  secrets: [process.env.THEME_COOKIE_SECRET ?? "secret"],
});

export const schema = z
  .enum(["dark", "light", "system"])
  .default("system")
  .catch("system");

export type ColorScheme = z.infer<typeof schema>;

const typedCookie = createTypedCookie({ cookie, schema });

export async function getColorScheme(request: Request): Promise<ColorScheme> {
  const colorScheme = await typedCookie.parse(request.headers.get("Cookie"));
  return colorScheme ?? "system";
}

export async function setColorScheme(colorScheme: ColorScheme) {
  return await typedCookie.serialize(colorScheme);
}
