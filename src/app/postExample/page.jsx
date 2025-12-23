import { createHelloGreeting } from "@/lib/hello";

export const metadata = {
    title: "POST",
};

export default async function PostExample() {
    const { message } = createHelloGreeting("Artem");

    return (
        <section className="content">
            <h2 className="section-title">Post request</h2>

            {message && <p>{message}</p>}
        </section>
    );
}
