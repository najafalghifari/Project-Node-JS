const Book = require('../book');
const BookManager = require('../bookManager');

describe('BookManager', () => {
  let bookManager;

  beforeEach(() => {
    bookManager = new BookManager();
  });

  test('Test menambahkan buku', () => {
    const book = new Book("Test Book", "Test Author", 2023);
    bookManager.addBook(book);
    expect(bookManager.getBookCount()).toBe(1);
  });

  test('Test menghapus buku yang ada', () => {
    const book = new Book("To Remove", "Author", 2023);
    bookManager.addBook(book);

    const removed = bookManager.removeBook("To Remove");
    expect(removed).toBe(true);
    expect(bookManager.getBookCount()).toBe(0);
  });

  // Test menghapus buku yang ada (versi error)
  test('Test menghapus buku yang ada (Error)', () => {
    const book = new Book("To Remove", "Author", 2023);
    bookManager.addBook(book);

    const removed = bookManager.removeBook("To Remove");
    expect(removed).toBe(false);

    expect(bookManager.getBookCount()).toBe(1);
  });


  // Test menghapus buku yang tidak ada
  test('Test menghapus buku yang tidak ada', () => {
    const book = new Book("Existing Book", "Author", 2023);
    bookManager.addBook(book);

    const removed = bookManager.removeBook("Not Found");
    expect(removed).toBe(false);
    expect(bookManager.getBookCount()).toBe(1);
  });

  // Test mencari buku berdasarkan author
  test('Test mencari buku berdasarkan author', () => {
    const book1 = new Book("Book A", "Author One", 2020);
    const book2 = new Book("Book B", "Author Two", 2021);
    const book3 = new Book("Book C", "Author One", 2022);

    bookManager.addBook(book1);
    bookManager.addBook(book2);
    bookManager.addBook(book3);

    const foundBooks = bookManager.findBooksByAuthor("Author One");
    expect(foundBooks.length).toBe(2);
    expect(foundBooks).toEqual(
      expect.arrayContaining([book1, book3])
    );
  });

  // Test mendapatkan semua buku
  test('Test mendapatkan semua buku', () => {
    const book1 = new Book("Book A", "Author One", 2020);
    const book2 = new Book("Book B", "Author Two", 2021);

    bookManager.addBook(book1);
    bookManager.addBook(book2);

    const allBooks = bookManager.getAllBooks();
    expect(allBooks.length).toBe(2);
    expect(allBooks).toEqual(
      expect.arrayContaining([book1, book2])
    );
  });

  // Test mendapatkan semua buku (versi error)
  test('Test mendapatkan semua buku (Error)', () => {
    const book1 = new Book("Book A", "Author One", 2020);
    const book2 = new Book("Book B", "Author Two", 2021);

    bookManager.addBook(book1);
    bookManager.addBook(book2);

    const allBooks = bookManager.getAllBooks();
    // ❌ Ekspektasi salah → seharusnya 2, tapi ditulis 1
    expect(allBooks.length).toBe(1);

    // ❌ Ekspektasi salah → hanya book1, book2 tidak dicek
    expect(allBooks).toEqual(
      expect.arrayContaining([book1])
    );
  });
});
