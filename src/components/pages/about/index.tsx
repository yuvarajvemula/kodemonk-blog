import Image from 'next/image';
import styles from './about.module.css';

const socialLinks = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/yuvarajvemula' },
    { label: 'GitHub', url: 'https://github.com/yuvarajvemula' },
    { label: 'X', url: 'https://twitter.com/YuvarajVemula' },
    { label: 'YouTube', url: 'https://www.youtube.com/@yuvarajdev' },
    { label: 'Email', url: 'mailto:shivarajnaidu@gmail.com' },
];

const About = () => {
    return (
        <main className={styles.about}>
            <section className={styles.content}>
                <Image className={styles.avatar} alt="Yuvaraj V" src="/avatar.png" width={112} height={112} unoptimized />
                <h1>About Yuvaraj V</h1>
                <p>
                    I work as a tech lead in Bangalore and write about software, Linux, and building scalable web and mobile applications.
                </p>
                <p>
                    I completed my B.E. in <abbr title="Electronics and Communication Engineering">ECE</abbr> at Anna University
                    (Jeppiaar Maamallan Institute of Technology, Sriperumbudur) and an MBA in Project Management at Bharathiar University, Coimbatore.
                </p>
                <p>You can find me on these platforms or send me an email.</p>
                <nav className={styles.socialLinks} aria-label="Social links">
                    {socialLinks.map(({ label, url }) => (
                        <a key={url} href={url} rel="noopener noreferrer" target="_blank">{label}</a>
                    ))}
                </nav>
            </section>
        </main>
    )
}

export default About;