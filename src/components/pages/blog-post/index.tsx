'use client'
/* eslint-disable @next/next/no-img-element */
import { format } from 'date-fns';
// import Seo from '../../components/seo';
import styles from './blog-post.module.css';
import { sharePost } from '@/services/share';
import { Post } from '@/services/blog.types';
// import config from '../website-config';

const FeaturedImage = ({ frontmatter }: any) => {
  const src = frontmatter.featuredImage.replace('../', '/assets/blog/');
  return (
    <img className="featured-image native-image d-block m-auto img-fluid h-100" src={src} decoding="async" alt={frontmatter.title} loading="lazy"></img>
  )

  // const {
  //   childImageSharp,
  //   extension,
  //   publicURL
  // } = frontmatter.featuredImage;

  // if (!childImageSharp && (extension === 'svg')) {
  //   return (
  //     <img className="featured-image native-image d-block m-auto img-fluid h-100" src={src} decoding="async" alt={frontmatter.title} loading="lazy"></img>
  //   )
  // }

  // return (
  //   <Image
  //     src={src}
  //     className="blog-post-featured-image"
  //     alt="Featured Image" />
  // );
}

type Props = Post;
// markup
const BlogPost: React.FC<Props> = ({ slug, content, frontmatter, timeToRead }) => {
  // const post = data.markdownRemark;

  const date = new Date(frontmatter.date);
  // 2018-08-20
  const datetime = format(date, 'yyyy-MM-dd');
  // 20 AUG 2018
  const displayDatetime = format(date, 'dd LLL yyyy');

  const seo = {
    title: frontmatter.title,
    // description: frontmatter.excerpt || excerpt,
    date: datetime,
    path: `/blog/${slug}`,
    // path: location.pathname || '',
    image: frontmatter.featuredImage
  };

  const share = async () => {
    sharePost({
      title: seo.title,
      // text: seo.description 
    });
  };

  return (
    <main className={styles.blogPost}>
      <article className={styles.article}>
        <header className={styles.articleHeader}>
          <h1>{frontmatter.title}</h1>
          <p>
            <time dateTime={datetime}>{displayDatetime}</time>
            <span aria-hidden="true"> · </span>
            {timeToRead}
            <button onClick={share} className={styles.shareButton} aria-label="Share this post">
              <i className="bi bi-share-fill"></i>
            </button>
          </p>
          <FeaturedImage frontmatter={frontmatter} />
        </header>

        <section className={styles.content} dangerouslySetInnerHTML={{ __html: content }}>
        </section>

      </article>
    </main>
  )
}

export default BlogPost
