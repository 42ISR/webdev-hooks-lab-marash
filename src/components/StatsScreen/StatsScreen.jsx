import StatsSummary from './StatsSummary/StatsSummary';
import ReadingCounter from './ReadingCounter/ReadingCounter';
import './StatsScreen.css';

export default function StatsScreen({
  books,
  pagesToday,
  onIncrementPages,
  onDecrementPages,
  onResetPages,
}) {
  return (
    <section className="screen">
      <p className="greeting">Статистика</p>
      <p className="greeting-sub">Как продвигается чтение</p>

      <StatsSummary books={books} />

      <ReadingCounter
        pagesToday={pagesToday}
        onIncrement={onIncrementPages}
        onDecrement={onDecrementPages}
        onReset={onResetPages}
      />
    </section>
  );
}