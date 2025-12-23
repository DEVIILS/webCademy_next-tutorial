import UserItem from "./UserItem";

async function getUsers() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users", {
        cache: "no-store",
    });

    if (!res.ok) throw new Error("Failed to fetch users");
    return res.json();
}

export default async function UsersPage() {
    const users = await getUsers();

    return (
        <section className="content">
            <h2 className="section-title"> Users </h2>
            <div className="users-list">
                {users.map((user) => (
                    <UserItem key={user.id} user={user} />
                ))}
            </div>
        </section>
    );
}
