function Card({ title, children, right }) {
    return (
        <div className="card">
            <div className="card-header d-flex justify-content-between" >
                <h5>{title}</h5>
                {right}
            </div>
            <div className="card-body">
                {children}
            </div>
        </div>
    );
}
export default Card;