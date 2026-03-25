import styles from './page.module.scss';
export default function FeedBacksPage() {
  return (
    <main className="section container">
      <div className={styles.noData}>
        <div className={styles.text}>
          <h2>Отзывов пока нет</h2>
        </div>
      </div>
    </main>
  );
}
