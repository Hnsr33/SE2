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

import { CSVCakeMapper } from "./mappers/cake.mapper";
import { CSVOrderMapper } from "./mappers/CSVOrder.mapper";

import { JSONBookMapper } from "./mappers/book.mapper";
import { JSONOrderMapper } from "./mappers/JSONOrder.mapper";

import { XMLToyMapper } from "./mappers/toy.mapper";
import { XMLOrderMapper } from "./mappers/TOYOrder.mapper";


async function main() {

    // CSV / Cake
    const csvData = await readCSVFile("src/data/cake orders.csv");

    const cakeMapper = new CSVCakeMapper();
    const csvOrderMapper = new CSVOrderMapper(cakeMapper);

    const cakeOrders = csvData.map(row =>
        csvOrderMapper.map(row)
    );


    // JSON / Book
    const jsonData = await readJSONFile("src/data/book orders.json");

    if (!Array.isArray(jsonData)) {
        throw new Error("Expected book orders JSON to contain an array");
    }

    const bookMapper = new JSONBookMapper();
    const jsonOrderMapper = new JSONOrderMapper(bookMapper);

    const bookOrders = jsonData.map(row =>
        jsonOrderMapper.map(row)
    );


    // XML / Toy
    const xmlData = await readXMLFile("src/data/toy orders.xml");

    if (
        !xmlData ||
        typeof xmlData !== "object" ||
        Array.isArray(xmlData)
    ) {
        throw new Error("Invalid XML data");
    }

    const xmlRoot = xmlData as Record<string, any>;
    const toyRows = xmlRoot.data?.row;

    if (!Array.isArray(toyRows)) {
        throw new Error("Expected XML data.row to contain an array");
    }

    const toyMapper = new XMLToyMapper();
    const xmlOrderMapper = new XMLOrderMapper(toyMapper);

    const toyOrders = toyRows.map(row =>
        xmlOrderMapper.map(row)
    );


    // Output
    logger.info("CAKE ORDERS");
    cakeOrders.forEach(order => logger.info("%o", order));

    logger.info("BOOK ORDERS");
    bookOrders.forEach(order => logger.info("%o", order));

    logger.info("TOY ORDERS");
    toyOrders.forEach(order => logger.info("%o", order));
}
 main();