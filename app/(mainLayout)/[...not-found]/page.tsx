import { notFound } from 'next/navigation';

export default function NotFound() {
  return (
    <main className="container section" style={{ height: '100vh' }}>
      Страница не найдена
    </main>
  );
}
