import Image from "next/image";

export const metadata = {
    title: "About",
};

export default function AboutPage() {
    return (
        <section className="content">
            <h2>About</h2>
            <p>
                Next.js - это мощный фреймворк поверх React, используемый ведущими компаниями для
                разработки производительный и масштабируемых приложений.
            </p>
            <Image src="/dodge-400-200.jpg" width={400} height={200} alt="Dodge" priority />
            <br />
            <br />
            <Image
                src="https://webcademy.ru/blog/wp-content/uploads/2023/07/Travel-X-Cover-870x400.jpg"
                width={400}
                height={200}
                alt="Norway"
                priority
            />
            {/* <img src="./dodge-400-200.jpg" alt="Dodge" /> */}
        </section>
    );
}
