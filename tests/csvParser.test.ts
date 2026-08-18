import { describe, expect, afterEach, beforeEach, test } from '@jest/globals';
import { promises as fs } from "fs";
import path from "path";
import os from "os";

import {
  readCSVFile,
  writeCSVFile
} from "../src/parsers/csvParser";

describe("CSV Parser", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(
      path.join(os.tmpdir(), "csv-test-")
    );
  });

  afterEach(async () => {
    await fs.rm(tempDir, {
      recursive: true,
      force: true
    });
  });

  test("should parse a valid CSV file without the header", async () => {
    const filePath = path.join(tempDir, "valid.csv");

    await fs.writeFile(
      filePath,
      "name,price\nBook,20\nPen,5"
    );

    const result = await readCSVFile(filePath);

    expect(result).toEqual([
      ["Book", "20"],
      ["Pen", "5"]
    ]);
  });

  test("should include the header when includeHeader is true", async () => {
    const filePath = path.join(tempDir, "header.csv");

    await fs.writeFile(
      filePath,
      "name,price\nBook,20"
    );

    const result = await readCSVFile(filePath, true);

    expect(result).toEqual([
      ["name", "price"],
      ["Book", "20"]
    ]);
  });

  test("should skip empty lines", async () => {
    const filePath = path.join(tempDir, "empty-lines.csv");

    await fs.writeFile(
      filePath,
      "name,price\n\nBook,20\n\nPen,5"
    );

    const result = await readCSVFile(filePath);

    expect(result).toEqual([
      ["Book", "20"],
      ["Pen", "5"]
    ]);
  });

  test("should throw an error when reading a file that does not exist", async () => {
    const filePath = path.join(tempDir, "missing.csv");

    await expect(
      readCSVFile(filePath)
    ).rejects.toThrow("Error reading CSV file");
  });

  test("should throw an error for malformed CSV", async () => {
    const filePath = path.join(tempDir, "invalid.csv");

    await fs.writeFile(
      filePath,
      'name,price\n"Book,20'
    );

    await expect(
      readCSVFile(filePath)
    ).rejects.toThrow();
  });

  test("should write data to a CSV file", async () => {
    const filePath = path.join(tempDir, "output.csv");

    const data = [
      ["name", "price"],
      ["Book", "20"],
      ["Pen", "5"]
    ];

    await writeCSVFile(filePath, data);

    const result = await fs.readFile(filePath, "utf-8");

    expect(result).toBe(
      "name,price\nBook,20\nPen,5\n"
    );
  });

  test("should write CSV data that can be read again", async () => {
    const filePath = path.join(tempDir, "orders.csv");

    const data = [
      ["name", "price"],
      ["Book", "20"],
      ["Pen", "5"]
    ];

    await writeCSVFile(filePath, data);

    const result = await readCSVFile(filePath, true);

    expect(result).toEqual(data);
  });

  test("should throw an error when writing to an invalid path", async () => {
    const filePath = path.join(
      tempDir,
      "folder-does-not-exist",
      "output.csv"
    );

    await expect(
      writeCSVFile(filePath, [["Book", "20"]])
    ).rejects.toThrow("Error writing CSV file");
  });
});