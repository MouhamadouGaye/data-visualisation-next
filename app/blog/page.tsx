import Link from "next/link";
import Footer from "../components/footer/Footer";
import Header from "../components/header/Header";
import styles from "./index.module.css";
import { BlogPost, blogPosts } from "@/app/data";
import BottomBlog from "./bottomBlog/BottomBlog";

const Blog: React.FC = () => {
  return (
    <div>
      {" "}
      <Header />
      <div className={styles.container}>
        <h1 className="blog">
          Bienvenue dans votre espace Blog <br />
          Vous avez un sujet qui vous intéresse? Veuillez m'écrire 🙂 <br />
          Un espace comme le mien ? send me{" "}
          <p style={{ color: "blue" }}>mgayeeeeee@gmail.com</p>
        </h1>
        <div className={styles.grid}>
          {blogPosts.map((post: BlogPost) => (
            // <BlogCard key={post.id} post={post} />
            <Link href={`/blog/${post.slug}`}>
              <div className={styles.postCard}>
                <h2 className={styles.title}>{post.title}</h2>
                <img className={styles.image} src={post.image} alt="" />
                <p className={styles.para}>{post.excerpt}</p>
                <h3>Read More</h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <div>
        <BottomBlog />
      </div>
      <Footer />
    </div>
  );
};

export default Blog;
