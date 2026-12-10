import './BookItem.css';

const coverPalette = ['#7c5a3c', '#4f6b52', '#7a3b3b', '#3f5566', '#8a6b3f', '#5c4a72'];
const coverColor = (id) => coverPalette[id % coverPalette.length];

export default function BookItem({ book, onToggleRead, onDelete }) {
  if (!book) return null; 

  return (
    <div className="book-row">
      <div className="book-cover" style={{ background: coverColor(book.id) }}>
        {book.title[0] || '?'}
      </div>
      <div className="book-info">
        <p className={`book-title${book.read ? ' done' : ''}`}>{book.title}</p>
        <div className="book-author">{book.author}</div>
      </div>
      
      <button 
        type="button" 
        className={`read-check${book.read ? ' checked' : ''}`}
        onClick={() => onToggleRead(book.id)}
      >
        <span className="check-circle">✓</span>
        <span className="read-label">Прочитано</span>
      </button>

      <button
        type="button"
        className="delete-btn"
        title="Убрать с полки"
        onClick={() => onDelete(book.id)}
      >
        ✕
      </button>
    </div>
  );
}