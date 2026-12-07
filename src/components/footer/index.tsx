import styles from './footer.module.css';

const socialLinks = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yuvarajvemula' },
    { label: 'GitHub', url: 'https://github.com/yuvarajvemula' },
    { label: 'X', url: 'https://twitter.com/YuvarajVemula' },
    { label: 'YouTube', url: 'https://www.youtube.com/@yuvarajdev' },
    { label: 'Email', url: 'mailto:shivarajnaidu@gmail.com' },
];

const Footer = () => {
    return (
        <footer className={styles.footer}>
            <div className={styles.inner}>
                <span>© {new Date().getFullYear()} Yuvaraj V</span>
                <nav aria-label="Social links">
                    {socialLinks.map(({ label, url }) => (
                        <a key={url} href={url} rel="noopener noreferrer" target="_blank">{label}</a>
                    ))}
                </nav>
            </div>
        </footer>
    )
}

export default Footer
