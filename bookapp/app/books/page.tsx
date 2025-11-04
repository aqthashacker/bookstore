import BookItem from '../../components/BookItem';

const books = [
  { id: 1, title: 'The Alchemist', author: 'Paulo Coelho' },
  { id: 2, title: '1984', author: 'George Orwell' },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
];

export default function BooksPage() {
  return (
    <div>
      <h1>Books List</h1>
      <ul>
        {books.map((book) => (
          <BookItem key={book.id} title={book.title} author={book.author} />
        ))}
      </ul>
    </div>
  );
}
