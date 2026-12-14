import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
          <p>Welcome to the equipment sign-out and monitoring facility</p>
          <Image 
          src="/generic.jpeg"
          width={300}
          height={300} 
          alt="picture of some stuff they have"/>
      </main>
    </div>
  );
}
