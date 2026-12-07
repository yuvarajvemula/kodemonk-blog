import { format } from 'date-fns';
import Link from 'next/link';
import { PostWithOutContent } from '@/services/blog.types';
import styles from './home.module.css';

interface Props {
    posts: PostWithOutContent[]
}

const categoryLabels: Record<string, string> = {
    angular: 'Angular',
    dotnet: '.NET',
    mongodb: 'MongoDB',
    nginx: 'Nginx',
    nodejs: 'Node.js',
    postgresql: 'PostgreSQL',
    redis: 'Redis',
    'react-native': 'React Native',
    web: 'Web',
};

const getCategory = (tags: string[] = []) => {
    const tag = tags.find((value) => categoryLabels[value.toLowerCase()]);
    return tag ? categoryLabels[tag.toLowerCase()] : tags[0] || 'Engineering';
};

const getPublishedDate = (value: Date | string) => {
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? String(value) : format(date, 'dd MMM yyyy');
};

const Home: React.FC<Props> = (props) => {
    return (
        <main className={styles.home}>
            <section className={styles.hero}>
                <h1>Engineering notes,<br />kept simple.</h1>
                <p>Practical write-ups on Node.js, React, databases and the cloud, by Yuvaraj V.</p>
            </section>
            <section className={styles.posts} aria-labelledby="posts-heading">
                <h2 id="posts-heading" className={styles.postsHeading}>All posts · {props.posts.length}</h2>
                <div>
                    {props.posts.map((post) => (
                        <Link className={styles.post} href={`/blog/${post.slug}`} key={post.slug}>
                            <time className={styles.date} dateTime={new Date(post.frontmatter.date).toISOString()}>
                                {getPublishedDate(post.frontmatter.date)}
                            </time>
                            <span>
                                <span className={styles.title}>{post.frontmatter.title}</span>
                                <span className={styles.meta}>{getCategory(post.frontmatter.tags)} · {post.timeToRead} read</span>
                            </span>
                        </Link>
                    ))}
                </div>
            </section>
        </main>
    )
}

export default Home;