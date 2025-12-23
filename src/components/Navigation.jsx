import Link from "next/link";

export const Navigation = () => {
    return (
        <nav className="navigation">
            <Link href="/" className="nav-link">
                Home
            </Link>
            <Link href="/about" className="nav-link">
                About
            </Link>
            <Link href="/users" className="nav-link">
                Users
            </Link>
            <Link href="/getExample" className="nav-link">
                Get
            </Link>
            <Link href="/postExample" className="nav-link">
                Post
            </Link>
            <Link href="/contacts" className="nav-link">
                Contacts
            </Link>
        </nav>
    );
};
