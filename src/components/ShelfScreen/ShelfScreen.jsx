import BookForm from './BookForm/BookForm.jsx';
import FilterChip from './FilterChip/FilterChip.jsx';
import BookList from './BookList/BookList.jsx';
import './ShelfScreen.css';

function pluralBooks(n) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return 'книга';
  if ([2, 3, 4].includes(mod10) && ![12, 13, 14].includes(mod100)) return 'книги';
  return 'книг';
}

export default function ShelfScreen({
  books,
  showOnlyUnread,
  onToggleFilter,
  onAddBook,
  onToggleRead,
  onDeleteBook,
}) {
  const visibleBooks = showOnlyUnread ? books.filter((b) => !b.read) : books;
  const subtitle =
    books.length === 0
      ? 'На полке пока пусто'
      : `На полке ${books.length} ${pluralBooks(books.length)}`;

  return (
    <section className="screen">
      <p className="greeting">Добрый вечер</p>
      <p className="greeting-sub">{subtitle}</p>

      {/* Передаем функцию добавления в форму */}
      <BookForm onAdd={onAddBook} />

      <div className="list-toolbar">
        <span className="toolbar-title">Книги</span>
        <FilterChip
          checked={showOnlyUnread}
          onChange={onToggleFilter}
          label="Только непрочитанные"
        />
      </div>

      {/* Передаем функции удаления и переключения в список */}
      <BookList 
        books={visibleBooks} 
        onToggleRead={onToggleRead} 
        onDelete={onDeleteBook} 
      />
    </section>
  );
}