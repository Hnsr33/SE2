import { promises as fs } from 'fs';
import { XMLParser, XMLValidator } from 'fast-xml-parser';

/**
 * Reads an XML file and converts its contents into a JavaScript object.
 * @param filePath - Path to the XML file
 * @returns Parsed XML data
 */
export async function readXMLFile(
  filePath: string
): Promise<Record<string, unknown>> {
  try {
    const fileContent = await fs.readFile(filePath, 'utf-8');

    const validationResult = XMLValidator.validate(fileContent);

    if (validationResult !== true) {
      throw new Error(validationResult.err.msg);
    }

    const parser = new XMLParser({
      ignoreAttributes: false,
      parseTagValue: true,
      parseAttributeValue: true,
      trimValues: true
    });

    return parser.parse(fileContent);
  } catch (error) {
    throw new Error(`Error reading XML file: ${error}`);
  }
}