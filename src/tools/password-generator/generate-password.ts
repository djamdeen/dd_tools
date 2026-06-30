export type PasswordOptions = {
  length: number;
  uppercase: boolean;
  lowercase: boolean;
  numbers: boolean;
  special: boolean;
};

export type PasswordStrength = "weak" | "medium" | "strong";

const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
const NUMBERS = "0123456789";
const SPECIAL = "!@#$%^&*()-_=+[]{}|;:,.<>?";

function getSelectedCharsets(options: PasswordOptions): string[] {
  const charsets: string[] = [];

  if (options.uppercase) charsets.push(UPPERCASE);
  if (options.lowercase) charsets.push(LOWERCASE);
  if (options.numbers) charsets.push(NUMBERS);
  if (options.special) charsets.push(SPECIAL);

  return charsets;
}

function getRandomIndex(max: number): number {
  const values = new Uint32Array(1);
  crypto.getRandomValues(values);
  return values[0] % max;
}

function getRandomCharacter(charset: string): string {
  return charset[getRandomIndex(charset.length)];
}

function shuffleCharacters(characters: string[]): string[] {
  const shuffled = [...characters];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = getRandomIndex(index + 1);
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

export function generatePassword(options: PasswordOptions): string {
  const selectedCharsets = getSelectedCharsets(options);
  if (selectedCharsets.length === 0 || options.length < 1) return "";

  const charset = selectedCharsets.join("");
  const requiredCharacters =
    options.length >= selectedCharsets.length
      ? selectedCharsets.map((selectedCharset) =>
          getRandomCharacter(selectedCharset),
        )
      : [];

  const characters = [...requiredCharacters];

  while (characters.length < options.length) {
    characters.push(getRandomCharacter(charset));
  }

  return shuffleCharacters(characters).join("");
}

export function getPasswordStrength(password: string): PasswordStrength {
  if (!password) return "weak";

  let score = 0;

  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score >= 5) return "strong";
  if (score >= 3) return "medium";
  return "weak";
}

export function getPasswordStrengthLabel(strength: PasswordStrength): string {
  switch (strength) {
    case "strong":
      return "Robuste";
    case "medium":
      return "Moyen";
    default:
      return "Faible";
  }
}
