import "./styles.css";

interface PaginadorProps {
    page: number;
    totalPages: number;
    setPage: (page: number) => void;
}

const Paginador = ({ page, totalPages, setPage }: PaginadorProps) => {
    if (totalPages <= 0) return null;

    const pagesSet = new Set<number>();
    for (let i = 1; i <= Math.min(3, totalPages); i++) pagesSet.add(i);
    for (let i = Math.max(1, totalPages - 2); i <= totalPages; i++) pagesSet.add(i);
    pagesSet.add(page);

    const pages = Array.from(pagesSet).sort((a, b) => a - b);

    return (
        <div className="PaginadorContainer">
            {page > 1 && (
                <div className="ArrowBtn" onClick={() => setPage(page - 1)}>
                    <p>{"<"}</p>
                </div>
            )}
            {pages.map((p, idx) => {
                const prev = pages[idx - 1];
                return (
                    <span key={p} className="PageGroup">
                        {prev && p - prev > 1 && <span className="Ellipsis">...</span>}
                        <div
                            className={`PageNum${p === page ? " PageActive" : ""}`}
                            onClick={() => setPage(p)}
                        >
                            <p>{p}</p>
                        </div>
                    </span>
                );
            })}
            {page < totalPages && (
                <div className="ArrowBtn" onClick={() => setPage(page + 1)}>
                    <p>{">"}</p>
                </div>
            )}
        </div>
    );
};

export default Paginador;
