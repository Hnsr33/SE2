import { describe, expect, afterEach, beforeEach, test } from '@jest/globals';
import { promises as fs } from "fs";
import path from "path";
import os from "os";

import { readXMLFile } from "../src/parsers/xmlParser";

describe("XML Parser", () => {
  let tempDir: string;

  beforeEach(async () => {
    tempDir = await fs.mkdtemp(path.join(os.tmpdir(), "xml-test-"));
  });

  afterEach(async () => {
    await fs.rm(tempDir, { recursive: true, force: true });
  });

  test("should parse valid XML", async () => {
    const filePath = path.join(tempDir, "valid.xml");

    await fs.writeFile(
      filePath,
      `
      <product>
        <name>Book</name>
        <price>20</price>
        <available>true</available>
      </product>
      `
    );

    const result = await readXMLFile(filePath);

    expect(result).toEqual({
      product: {
        name: "Book",
        price: 20,
        available: true
      }
    });
  });

  test("should parse nested XML elements", async () => {
    const filePath = path.join(tempDir, "nested.xml");

    await fs.writeFile(
      filePath,
      `
      <order>
        <customer>
          <name>Ali</name>
          <address>
            <city>Beirut</city>
          </address>
        </customer>
      </order>
      `
    );

    const result = await readXMLFile(filePath);

    expect(result).toEqual({
      order: {
        customer: {
          name: "Ali",
          address: {
            city: "Beirut"
          }
        }
      }
    });
  });

  test("should parse repeated XML elements", async () => {
    const filePath = path.join(tempDir, "repeated.xml");

    await fs.writeFile(
      filePath,
      `
      <orders>
        <order>
          <product>Book</product>
        </order>
        <order>
          <product>Pen</product>
        </order>
      </orders>
      `
    );

    const result = await readXMLFile(filePath);

    expect(result).toEqual({
      orders: {
        order: [
          { product: "Book" },
          { product: "Pen" }
        ]
      }
    });
  });

  test("should throw an error for malformed XML", async () => {
    const filePath = path.join(tempDir, "invalid.xml");

    await fs.writeFile(
      filePath,
      `
      <product>
        <name>Book</name>
      </wrongTag>
      `
    );

    await expect(
      readXMLFile(filePath)
    ).rejects.toThrow();
  });

  test("should throw an error when the file does not exist", async () => {
    await expect(
      readXMLFile("does-not-exist.xml")
    ).rejects.toThrow();
  });
});