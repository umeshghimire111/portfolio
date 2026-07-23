const users = [
  { id: 1, name: "Hrit", email: "hrit@example.com" },
  { id: 2, name: "Russel", email: "russel@example.com" }];

  const emails =users.map(user=> user.email);
  console.log(emails);

const products = [
  { name: "Laptop", active: true },
  { name: "Phone", active: false },
  { name: "Tablet", active: true },
];

const activeproduct =products.filter(product=> product.name,product.active);
console.log(activeproduct);

const activeProducts = products.filter(product => product.active);

console.log(activeProducts);

const orders = [
  { orderId: 1, amount: 250 },
  { orderId: 2, amount: 450 },
];

const totalRevenue = orders.reduce((total, order) => total + order.amount, 0);

console.log(totalRevenue);
\const users = [
  { name: "Alice", logins: { web: 4, mobile: 6 } },
  { name: "Bob", logins: { web: 2, mobile: 1 } },
];

const summaries = users.map(user => ({
  name: user.name,
  totalLogins: user.logins.web + user.logins.mobile
}));

console.log(summaries);
const books = [
  { title: "1984", genre: "Dystopian" },
  { title: "Brave New World", genre: "Dystopian" },
  { title: "The Hobbit", genre: "Fantasy" },
];

const groupedBooks = books.reduce((result, book) => {
  if (!result[book.genre]) {
    result[book.genre] = [];
  }

  result[book.genre].push(book.title);
  return result;
}, {});

console.log(groupedBooks);