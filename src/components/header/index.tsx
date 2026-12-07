import Image from 'next/image';
import Link from 'next/link';
import styles from './header.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link className={styles.brand} href="/" aria-label="yuvaraj.dev blog home">
          <Image src="/brand/lockup.svg" width={204} height={40} alt="yuvaraj.dev" unoptimized priority />
          <span className={styles.badge}>blog</span>
        </Link>
        <nav className={styles.navigation} aria-label="Main navigation">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
        </nav>
      </div>
    </header>
  )
}

export default Header
