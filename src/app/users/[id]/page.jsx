import Link from "next/link";
import { notFound } from "next/navigation";
// import { use } from "react";

export async function generateMetadata({ params }) {
    return {
        title: "ID: " + (await params).id,
    };
}

async function getUser(id) {
    const res = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
        cache: "no-store",
    });

    if (res.status == 404) {
        notFound();
    }

    if (!res.ok) throw new Error("Failed to fetch user");
    return res.json();
}

export default async function UsersPage({ params }) {
    const { id } = await params;
    const user = await getUser(id);

    return (
        <section>
            <div className="ssss">
                <Link href={user.id == 1 ? "/" : `/users/${user.id - 1}`}>
                    {user.id == 1 ? "back to Home" : `<-- previous User`}
                </Link>

                <h2 className="section-title"> User #{user.id}</h2>

                <Link href={user.id == 10 ? "/" : `/users/${user.id + 1}`}>
                    {user.id == 10 ? "back to Home" : `next User -->`}
                </Link>
            </div>
            <div className="card card--user-details">
                <span className="muted">Name</span>
                <span>{user.name}</span>
                <span className="muted">Username</span>
                <span>{user.username}</span>
                <span className="muted">Email</span>
                <span>{user.email}</span>
                <span className="muted">Phone</span>
                <span>{user.phone}</span>
                <span className="muted">Website</span>
                <span>{user.website}</span>
                <span className="muted">Company</span>
                <span>{user.company?.name}</span>
                <span className="muted">Address</span>
                <span>
                    {user.address?.city}, {user.address?.street}
                    {user.address?.suite}
                </span>
            </div>
        </section>
    );
}
