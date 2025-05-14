import { auth } from '@/server/auth';
import { Text } from '@mantine/core';
import styles from './index.module.css';

export default async function Home() {
  const session = await auth();

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>
          Create <span className={styles.pinkSpan}>T3</span> App
        </h1>
        <div className={styles.showcaseContainer}>
          <p className={styles.showcaseText}>{session?.address}</p>
        </div>
        <Text c="red" size="xl">
          Hello from Mantine
        </Text>
      </div>
    </main>
  );
}
