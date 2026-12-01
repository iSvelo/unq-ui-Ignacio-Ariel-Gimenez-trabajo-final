import "../styles/badRequest.css"

const BadRequest = () => {
    return (
        <div className="badRequest_container">
            <h1 className="badRequest_h1">Error 404</h1>
            <p className="badRequest_p">Página no encontrada: revisá la URL</p>
        </div>
    )
}

export default BadRequest