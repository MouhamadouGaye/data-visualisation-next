// "use client";
// import { useState, useEffect, useRef } from "react";
// import styles from "./BottomBlog.module.css";

// const BottomBlog = () => {
//   const titles = [
//     "Senegalese Country",
//     "The Economy That’ll Help Developing Countries",
//     "The Youngest Elected President is Doing Great",
//     "There is Not a Real Opposition in Senegal",
//   ];

//   const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
//   const sectionsRefs = useRef<(HTMLElement | null)[]>([]);

//   const handleScroll = () => {
//     const scrollPosition = window.scrollY + window.innerHeight / 2;
//     sectionsRefs.current.forEach((section, index) => {
//       const rect = section?.getBoundingClientRect();
//       if (rect && rect.top + window.scrollY <= scrollPosition) {
//         setFocusedIndex(index);
//       }
//     });
//   };

//   useEffect(() => {
//     window.addEventListener("scroll", handleScroll);
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   const getParagraphContent = (index: number) => {
//     const paragraphs = [
//       `Senegal, located on the west coast of Africa, is known for its rich history, diverse culture, and political stability. Dakar, the capital city, is a hub of West African art, music, and culture. The country's strategic location and democratic system have made it an important player in African politics.`,
//       `Many believe that developing countries' economies, like Senegal’s, can be transformed by leveraging natural resources, investments in technology, and education. Infrastructure development, fostering entrepreneurship, and international trade can accelerate growth in such economies.`,
//       `In Senegal, the youngest elected president is making waves with progressive policies aimed at improving infrastructure, healthcare, and education. His initiatives to combat unemployment and boost innovation are showing promising results, which are gaining global attention.`,
//       `Senegal’s political landscape currently faces criticism for its lack of a strong opposition party. Many argue that this absence challenges the democratic process, but some see it as an opportunity for the ruling party to implement reforms without significant obstruction.`,
//     ];

//     return paragraphs[index];
//   };

//   return (
//     <div className={styles.container}>
//       <div className={styles.leftPanel}>
//         {titles.map((title, index) => (
//           <h2
//             key={index}
//             className={`${styles.title} ${
//               focusedIndex === index ? styles.focused : ""
//             }`}
//           >
//             {title}
//           </h2>
//         ))}
//       </div>
//       <div className={styles.rightPanel}>
//         {titles.map((title, index) => (
//           <section
//             key={index}
//             ref={(el) => (sectionsRefs.current[index] = el)}
//             className={styles.section}
//           >
//             <h2 className={styles.sectionTitle}>{title}</h2>
//             <p>{getParagraphContent(index)}</p>
//           </section>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BottomBlog;
// "use client";
// import { useState, useEffect, useRef } from "react";
// import styles from "./BottomBlog.module.css";

// const BottomBlog = () => {
//   const titles = [
//     "Senegalese Country",
//     "The Economy That’ll Help Developing Countries",
//     "The Youngest Elected President is Doing Great",
//     "There is Not a Real Opposition in Senegal",
//   ];

//   const getParagraphContent = (index: number) => {
//     const paragraphs = [
//       `Senegal, located on the west coast of Africa, is known for its rich history, diverse culture, and political stability. Dakar, the capital city, is a hub of West African art, music, and culture. The country's strategic location and democratic system have made it an important player in African politics.`,
//       `Many believe that developing countries' economies, like Senegal’s, can be transformed by leveraging natural resources, investments in technology, and education. Infrastructure development, fostering entrepreneurship, and international trade can accelerate growth in such economies.`,
//       `In Senegal, the youngest elected president is making waves with progressive policies aimed at improving infrastructure, healthcare, and education. His initiatives to combat unemployment and boost innovation are showing promising results, which are gaining global attention.`,
//       `Senegal’s political landscape currently faces criticism for its lack of a strong opposition party. Many argue that this absence challenges the democratic process, but some see it as an opportunity for the ruling party to implement reforms without significant obstruction.`,
//     ];

//     return paragraphs[index];
//   };

//   const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
//   const sectionsRefs = useRef<(HTMLElement | null)[]>([]);

//   const handleScroll = () => {
//     const scrollPosition = window.scrollY + window.innerHeight / 2;
//     sectionsRefs.current.forEach((section, index) => {
//       const rect = section?.getBoundingClientRect();
//       if (rect && rect.top + window.scrollY <= scrollPosition) {
//         setFocusedIndex(index);
//       }
//     });
//   };

//   useEffect(() => {
//     window.addEventListener("scroll", handleScroll);
//     return () => {
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   return (
//     <div className={styles.container}>
//       {/* Left side with dots and lines */}
//       <div className={styles.leftPanel}>
//         {titles.map((title, index) => (
//           <div key={index} className={styles.titleContainer}>
//             {/* Dot */}
//             <div
//               className={`${styles.dot} ${
//                 focusedIndex === index ? styles.activeDot : ""
//               }`}
//             ></div>
//             {/* Line between dots */}
//             {index < titles.length - 1 && <div className={styles.line}></div>}
//           </div>
//         ))}
//       </div>

//       {/* Right side with content */}
//       <div className={styles.rightPanel}>
//         {titles.map((title, index) => (
//           <section
//             key={index}
//             ref={(el) => (sectionsRefs.current[index] = el)}
//             className={styles.section}
//           >
//             <h2
//               className={`${styles.sectionTitle} ${
//                 focusedIndex === index ? styles.focused : ""
//               }`}
//             >
//               {title}
//             </h2>
//             <p>{getParagraphContent(index)}</p>
//           </section>
//         ))}
//       </div>
//     </div>
//   );
// };

// export default BottomBlog;
"use client";
import { useState, useEffect, useRef } from "react";
import styles from "./BottomBlog.module.css";

const BottomBlog = () => {
  const titles = [
    "Senegalese Country",
    "The Economy That’ll Help Developing Countries",
    "The Youngest Elected President is Doing Great",
    "There is Not a Real Opposition in Senegal",
  ];

  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const sectionsRefs = useRef<(HTMLElement | null)[]>([]);

  const getParagraphContent = (index: number) => {
    const paragraphs = [
      `Senegal, located on the west coast of Africa, is known for its rich history, diverse culture, and political stability. Dakar, the capital city, is a hub of West African art, music, and culture. The country's strategic location and democratic system have made it an important player in African politics.`,
      `Many believe that developing countries' economies, like Senegal’s, can be transformed by leveraging natural resources, investments in technology, and education. Infrastructure development, fostering entrepreneurship, and international trade can accelerate growth in such economies.`,
      `In Senegal, the youngest elected president is making waves with progressive policies aimed at improving infrastructure, healthcare, and education. His initiatives to combat unemployment and boost innovation are showing promising results, which are gaining global attention.`,
      `Senegal’s political landscape currently faces criticism for its lack of a strong opposition party. Many argue that this absence challenges the democratic process, but some see it as an opportunity for the ruling party to implement reforms without significant obstruction.`,
    ];

    return paragraphs[index];
  };
  // SIMPLE TEST
  // const x = (index: number) => {
  //   const y = ["a", "b", "c", "d"];
  //   return y[index];
  // };
  //FIN DU SIMPLE TEST

  const handleScroll = () => {
    const scrollPosition = window.scrollY + window.innerHeight / 2;
    sectionsRefs.current.forEach((section, index) => {
      const rect = section?.getBoundingClientRect();
      if (rect && rect.top + window.scrollY <= scrollPosition) {
        setFocusedIndex(index);
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div className={styles.container}>
      {/* Left side with titles, dots, and lines */}
      <div className={styles.leftPanel}>
        {titles.map((title, index) => (
          <div key={index} className={styles.titleContainer}>
            {/* Dot */}
            <div
              className={`${styles.dot} ${
                focusedIndex === index ? styles.activeDot : ""
              }`}
            ></div>
            {/* Title */}
            <h2
              className={`${styles.leftTitle} ${
                focusedIndex === index ? styles.activeTitle : ""
              }`}
            >
              {title}
            </h2>
            {/* Line */}
            {index < titles.length - 1 && <div className={styles.line}></div>}
          </div>
        ))}
      </div>

      {/* Right side with content */}
      <div className={styles.rightPanel}>
        {titles.map((title, index) => (
          <section
            key={index}
            ref={(el) => (sectionsRefs.current[index] = el)}
            className={styles.section}
          >
            <h2
              className={`${styles.sectionTitle} ${
                focusedIndex === index ? styles.focused : ""
              }`}
            >
              {title}
            </h2>
            <p>{getParagraphContent(index)}</p>
          </section>
        ))}
      </div>
    </div>
  );
};

export default BottomBlog;
