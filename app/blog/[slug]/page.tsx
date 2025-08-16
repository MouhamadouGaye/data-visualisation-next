import Header from "@/app/components/header/Header";
import styles from "./slug.module.css";
import { blogPosts } from "@/app/data";
import Footer from "@/app/components/footer/Footer";
import Link from "next/link";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  function getFirst15WordsFromHTML(htmlContent) {
    // Créer un élément DOM temporaire pour insérer le HTML
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = htmlContent; // Injecter le HTML

    // Récupérer le texte brut sans les balises HTML
    const textContent = tempDiv.textContent || tempDiv.innerText || "";

    // Diviser le texte en un tableau de mots
    const words = textContent.split(/\s+/);

    // Récupérer les 15 premiers mots et les joindre dans une chaîne de caractères
    const first15Words = words.slice(0, 15).join(" ");

    return first15Words;
  }
  const post = blogPosts.find((post) => post.slug === params.slug);

  // If no post is found, show a message or handle the error
  if (!post) {
    return <div>Post not found</div>;
  }

  return (
    <div>
      <Header />
      <div className={styles.bigContainer}>
        <div className={styles.left}>
          <div className={styles.containerr}>
            <h1 className={styles.blogTitle}>{post.title}</h1>
            <img src={post.image} alt={post.title} className={styles.image} />
            {/* className={styles.blogPara} */}
            <div className="analysis-container">
              <div
                dangerouslySetInnerHTML={{
                  __html: post.content.economyAnalysis.introduction,
                }}
              />
              <div
                dangerouslySetInnerHTML={{
                  __html: post.content.economyAnalysis.development,
                }}
              />

              <div
                dangerouslySetInnerHTML={{
                  __html: post.content.economyAnalysis.conclusion,
                }}
              />
            </div>
          </div>
          <div style={{ paddingLeft: "70%" }}>
            <h1>❝ Mouhamadou GAYE ❝</h1>
            <ul style={{}}>
              <li>
                <p> Copywritter</p>
              </li>
              <li>
                <p> Finace & Management</p>
              </li>
              <li>
                <p> Tech Developer</p>
              </li>
            </ul>
          </div>
        </div>
        <div className={styles.right}>
          <h1 className={styles.LeftBigTitle}>Latest Written Facts</h1>
          {blogPosts.map((post) => (
            <Link href={`/blog/${post.slug}`}>
              <div className={styles.rightCard}>
                <h2 className={styles.title}>{post.title}</h2>
                <img className={styles.imagee} src={post.image} alt="" />
                <p>{post.excerpt}</p>
                <h3>Read More</h3>
              </div>
            </Link>
          ))}
        </div>
        <div className={styles.myspaceblog}>
          <h1>
            M<br /> Y <br /> <br />S <br />P <br />A <br /> C <br />E <br />{" "}
            <br />& <br />
            <br />B <br />L <br /> O <br />G
          </h1>
        </div>
      </div>
      <Footer />
    </div>
  );
}
