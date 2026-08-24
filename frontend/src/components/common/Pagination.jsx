function Pagination({ meta, onPage }) {
    if (!meta.links) return null;
    return (
        <nav>
            <ul className="pagination">
                {meta.links.map((link, index) => (
                    <li
                        key={index}
                        className={`page-item ${
                            link.active ? "active" : ""
                        }`}
                    >
                        <button
                            className="page-link"
                            disabled={!link.url}
                            onClick={() => {

                                if (!link.url) return;

                                const page = new URL(link.url)
                                    .searchParams
                                    .get("page");

                                onPage(page);

                            }}
                            dangerouslySetInnerHTML={{
                                __html: link.label,
                            }}
                        />
                    </li>
                ))}
            </ul>
        </nav>
    );
}

export default Pagination;