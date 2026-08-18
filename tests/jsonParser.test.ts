import { describe, expect, afterEach, beforeEach, test } from '@jest/globals';
import { promises as fs } from "fs";
import path from "path";
import os from "os";

import { readJSONFile } from "../src/parsers/jsonParser";

describe("JSON Parser", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "json-test-"));
  });

  afterEach(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  test("should parse a valid JSON object", async () => {
    const filePath = path.join(tempDir, "valid.json");

    await fs.writeFile(
      filePath,
      JSON.stringify({
        name: "Book",
        price: 20,
        available: true
      })
    );

    const result = await readJSONFile(filePath);

    expect(result).toEqual({
      name: "Book",
      price: 20,
      available: true
    });
  });

  test("should parse arrays", async () => {
    const filePath = path.join(tempDir, "array.json");

    await fs.writeFile(
      filePath,
      JSON.stringify([
        { name: "Book", price: 20 },
        { name: "Pen", price: 5 }
      ])
    );

    const result = await readJSONFile(filePath);

    expect(result).toEqual([
      { name: "Book", price: 20 },
      { name: "Pen", price: 5 }
    ]);
  });

  test("should parse nested objects", async () => {
    const filePath = path.join(tempDir, "nested.json");

    await fs.writeFile(
      filePath,
      JSON.stringify({
        customer: {
          name: "Ali",
          address: {
            city: "Beirut"
          }
        }
      })
    );

    const result = await readJSONFile(filePath);

    expect(result).toEqual({
      customer: {
        name: "Ali",
        address: {
          city: "Beirut"
        }
      }
    });
  });

  test("should handle strings, numbers, booleans, null and arrays", async () => {
    const filePath = path.join(tempDir, "types.json");

    await fs.writeFile(
      filePath,
      JSON.stringify({
        name: "Book",
        price: 20.5,
        available: true,
        description: null,
        categories: ["Education", "Programming"]
      })
    );

    const result = await readJSONFile(filePath);

    expect(result).toEqual({
      name: "Book",
      price: 20.5,
      available: true,
      description: null,
      categories: ["Education", "Programming"]
    });
  });

  test("should throw an error for malformed JSON", async () => {
    const filePath = path.join(tempDir, "invalid.json");

    await fs.writeFile(
      filePath,
      `{
        "name": "Book",
        "price": 20,
      }`
    );

    await expect(
      readJSONFile(filePath)
    ).rejects.toThrow();
  });

  test("should throw an error for an empty JSON file", async () => {
    const filePath = path.join(tempDir, "empty.json");

    await fs.writeFile(filePath, "");

    await expect(
      readJSONFile(filePath)
    ).rejects.toThrow();
  });

  test("should throw an error when the file does not exist", async () => {
    await expect(
      readJSONFile("does-not-exist.json")
    ).rejects.toThrow();
  });
});