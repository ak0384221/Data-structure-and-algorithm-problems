//🗂️ 1. Given an array of user objects, return the full names of users who are active.
const users = [
  { firstName: "Alice", lastName: "Smith", isActive: true },
  { firstName: "Bob", lastName: "Brown", isActive: false },
  { firstName: "Charlie", lastName: "Davis", isActive: true },
];

function findActivePerson(users) {
  return users
    .filter((obj) => obj.isActive === true)
    .map((obj) => `${obj.firstName} ${obj.lastName}`);
}

//🛒 2. Shopping Cart Total
// Problem: From a list of items in a shopping cart, return the total price of items that are in stock
const cart = [
  { name: "Laptop", price: 1200, inStock: true },
  { name: "Mouse", price: 20, inStock: false },
  { name: "Monitor", price: 300, inStock: true },
];

function findTotal(cart) {
  const total = cart
    .filter((value) => value.inStock)
    .map((obj) => obj.price)
    .reduce((sum, curr) => sum + curr, 0);

  console.log(total);
}

// 📈 3. Filter and Format Employee Emails
// Problem: Get email addresses of employees in the "Engineering" department.
const employees = [
  { name: "John", email: "john@example.com", department: "Engineering" },
  { name: "Maya", email: "maya@example.com", department: "HR" },
  { name: "Liam", email: "liam@example.com", department: "Engineering" },
];

function findEmail(employeeArr) {
  return employeeArr
    .filter((obj) => obj.department === "Engineering")
    .map((obj) => obj.email);
}

// 🕵️ 4. Anonymize Sensitive Info
// Problem: Given a list of people, return a new list of objects with only non-sensitive info (name and city).

const people = [
  { name: "Sam", city: "Austin", ssn: "123-45-6789", salary: 50000 },
  { name: "Lila", city: "Denver", ssn: "987-65-4321", salary: 70000 },
];

function anonymizeInfo(arr) {
  return arr.map((obj) => ({ name: obj.name, city: obj.city }));
}

console.log(anonymizeInfo(people));
