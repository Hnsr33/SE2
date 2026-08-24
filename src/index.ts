/*
import { FinanceCalculator, ItemValidator, MaxPriceValidator, OrderManagement, PriceValidator, Validator } from "./app";
import logger from "./util/logger";

const orders = [
  { id: 1, item: "Sponge", price: 15 },
  { id: 2, item: "Chocolate", price: 20 },
  { id: 3, item: "Fruit", price: 18 },
  { id: 4, item: "Red Velvet", price: 25 },
  { id: 5, item: "Coffee", price: 8 },
];

const rules = [
  new PriceValidator(),
  new MaxPriceValidator(),
  new ItemValidator(),
];

const orderManager = new OrderManagement(new Validator(rules), new FinanceCalculator());
for (const order of orders) {
  orderManager.addOrder(order.item, order.price);
}

// Adding a new order directly
const newItem = "Marble";
const newPrice = 22;


logger.info("Orders after adding a new order:  %o", orderManager.getOrders());

// Calculate Total Revenue directly
logger.info("Total Revenue:" + orderManager.getRevenue());

// Calculate Average Buy Power directly
logger.info("Average Buy Power:" + orderManager.getAverageBuyPower().toFixed(2));

// Fetching an order directly
const fetchId = 2;
const fetchedOrder = orderManager.getOrder(fetchId);
logger.info("Order with ID 2: %o", fetchedOrder);

// Attempt to fetch a non-existent order
const nonExistentId = 10;
const nonExistentOrder = orderManager.getOrder(nonExistentId);
logger.info("Order with ID 10 (non-existent):" + nonExistentOrder);
*/
import logger from "./util/logger";

import { readCSVFile } from "./parsers/csvParser";
import { readJSONFile } from "./parsers/jsonParser";
import { readXMLFile } from "./parsers/xmlParser";
import { CakeBuilder } from "./models/builders/cake.builder";
import { BookBuilder } from "./models/builders/book.builder";
import { ToyBuilder } from "./models/builders/toy.builder";

async function main() {
  const cakeBuilder = new CakeBuilder();
  const bookBuilder = new BookBuilder();
  const toyBuilder = new ToyBuilder();

  const cake = cakeBuilder.setType("Birthday")
    .setFlavor("Chocolate")
    .setFilling("Vanilla Cream")
    .setSize("Medium")
    .setLayers("2")
    .setFrostingType("Buttercream")
    .setFrostingFlavor("Chocolate")
    .setDecorationType("Sprinkles")
    .setDecorationColor("Rainbow")
    .setCustomMessage("Happy Birthday!")
    .setShape("Round")
    .setAllergies("None")
    .setSpecialIngredients("None")
    .setPackagingType("Box")
    .build();

  const book = bookBuilder.setBookTitle("The Great Gatsby")
    .setAuthor("F. Scott Fitzgerald")
    .setGenre("Fiction")
    .setFormat("Hardcover")
    .setLanguage("English")
    .setPublisher("Scribner")
    .setSpecialEdition("First Edition")
    .setPackaging("Box")
    .build();

  const toy = toyBuilder.setType("Action Figure")
    .setAgeGroup("8+")
    .setBrand("Hasbro")
    .setMaterial("Plastic")
    .setBatteryRequired("No")
    .setEducational("Yes")
    .build();

  const csvData = await readCSVFile("src/data/cake orders.csv");
  const jsonData = await readJSONFile("src/data/book orders.json");
  const xmlData = await readXMLFile("src/data/toy orders.xml");

  logger.info("CSV DATA");
  csvData.forEach(row => logger.info(row));

  logger.info("JSON DATA");
  logger.info(JSON.stringify(jsonData, null, 2));

  logger.info("XML DATA");
  logger.info(JSON.stringify(xmlData, null, 2));

  logger.info(cake);
  logger.info(book);
  logger.info(toy);
}

main();
