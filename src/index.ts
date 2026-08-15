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
import { readCSVFile } from "./util/parser";

async function main() {
  const data = await readCSVFile("orders.csv");
  // for each row in data, log the row
  data.forEach(row => logger.info(row));
}

main();