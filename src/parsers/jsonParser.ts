import { promises as fs } from 'fs';

export type JsonValue =
  | string
  | number
  | boolean
  | null
  | JsonValue[]
  | { [key: string]: JsonValue };

/**
 * Reads a JSON file and converts its contents into a JavaScript value.
 * @param filePath - Path to the JSON file
 * @returns Parsed JSON data
 */
export async function readJSONFile(filePath: string): Promise<JsonValue> {
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(fileContent) as JsonValue;
  } catch (error) {
    throw new Error(`Error reading JSON file: ${error}`);
  }
}