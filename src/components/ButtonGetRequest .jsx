"use client";

async function GetMessageFromAPI(params) {
    const res = await fetch("/api/hello");
    return res.json();
}

export default function ButtonGetRequest() {
    const clickHandler = async () => {
        const { message } = await GetMessageFromAPI();
        alert(message);
    };

    return (
        <button onClick={clickHandler} className="btn btn-ghost">
            Make Get request (client)
        </button>
    );
}
