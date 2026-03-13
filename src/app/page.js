import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Image
          className={styles.logo}
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className={styles.intro}>
          <h1>Première approche de Next.JS</h1>
          <p>
            Consultez mon {" "}
            <a
              href="https://github.com/dang-thanh-toan"
              target="_blank"
              rel="noopener noreferrer"
            >
               GitHub
            </a>{" "}
            ou mon {" "}
            <a
              href="https://tdpro.alwaysdata.net/cv_dang.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              CV
            </a>
            .
          </p>
        </div>
        <div className={styles.ctas}>
          <a
            className={styles.primary}
            href="https://www.linkedin.com/in/thanh-toan-dang/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Image
              className={styles.logo}
              src="/vercel.svg"
              alt="Vercel logomark"
              width={16}
              height={16}
            />
            Linkedin
          </a>
          <a
            className={styles.secondary}
            href="https://nextjs.org/docs?utm_source=create-next-app&utm_medium=appdir-template&utm_campaign=create-next-app"
            target="_blank"
            rel="noopener noreferrer"
          >
            Documentation
          </a>
        </div>
      </main>
    </div>
  );
}
