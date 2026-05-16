/** Default avatars from alohe/avatars (MIT) — hosted locally, not hotlinked. © alohe */

export const AVATAR_IMAGES = [
  "/avatars/notion_1.png",
  "/avatars/notion_2.png",
  "/avatars/notion_3.png",
  "/avatars/notion_4.png",
  "/avatars/notion_5.png",
] as const;

export function avatarForIndex(index: number): string {
  return AVATAR_IMAGES[index % AVATAR_IMAGES.length];
}

export const DEFAULT_USER_AVATAR = AVATAR_IMAGES[0];
