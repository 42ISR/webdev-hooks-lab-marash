import { useState } from 'react';
import Input from './Input/Input.jsx';
import Button from './Button/Button.jsx';
import './BookForm.css';

export default function BookForm({ onAdd }) {
  const [title, setTitle] = useState('');

  function submit() {
    const trimmed = title.trim();
    if (!trimmed) return;
    onAdd(trimmed); 
    setTitle('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') submit();
  }

  return (
    <div className="add-book-row">
      <Input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Название книги..."
      />
      <Button onClick={submit}>Добавить на полку</Button>
    </div>
  );
}