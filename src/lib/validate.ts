export const isEmail = (text: string) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(text.trim());
export const isSecureLink = (text: string) => /^https:\/\/\S+\.\S+/.test(text) && URL.canParse(text);
