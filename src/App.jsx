import { useState } from 'react';
import ViewSwitch from './components/ViewSwitch/ViewSwitch';
import ShelfScreen from './components/ShelfScreen/ShelfScreen';
import StatsScreen from './components/StatsScreen/StatsScreen';
import './App.css';

const initialBooks = [
  { id: 1, title: 'Лисья нора', author: 'Нора Сакавич', read: true },
  { id: 2, title: 'Король ворона', author: 'Нора Сакавич', read: false },
  { id: 3, title: 'Свита короля', author: 'Нора Сакавич', read: false },
];

export default function App() {
  const [currentScreen, setCurrentScreen] = useState('shelf');
  const [books, setBooks] = useState(initialBooks);
  const [showOnlyUnread, setShowOnlyUnread] = useState(false);
  const [pagesToday, setPagesToday] = useState(0);

   function addBook(title) {
    const id = books.length ? Math.max(...books.map((b) => b.id)) + 1 : 1;
    setBooks((prev) => [...prev, { id, title, author: 'Автор не указан', read: false }]);
  }

  function deleteBook(id) {
    setBooks((prev) => prev.filter((book) => book.id !== id));
  }

  function toggleRead(id) {
    setBooks((prev) =>
      prev.map((book) => (book.id === id ? { ...book, read: !book.read } : book))
    );
  }

  const incrementPages = () => setPagesToday((prev) => prev + 1);
  const decrementPages = () => setPagesToday((prev) => Math.max(0, prev - 1));
  const resetPages = () => setPagesToday(0);

  return (
    <div className="app">
      <header className="app-header">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div className="brand-name">Shelf</div>
        </div>
        <ViewSwitch currentScreen={currentScreen} onChange={setCurrentScreen} />
      </header>

      {currentScreen === 'shelf' ? (
        <ShelfScreen
          books={books}
          showOnlyUnread={showOnlyUnread}
          onToggleFilter={setShowOnlyUnread}
          onAddBook={addBook}
          onToggleRead={toggleRead}
          onDeleteBook={deleteBook}
        />
      ) : (
        <StatsScreen
          books={books}
          pagesToday={pagesToday}
          onIncrementPages={incrementPages}
          onDecrementPages={decrementPages}
          onResetPages={resetPages}
        />
      )}
    </div>
  );
}