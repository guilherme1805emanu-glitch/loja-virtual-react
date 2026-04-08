import { Outlet } from "react-router"
import './styles.scss'


const Layout = () => {
    return (
        <>
            <header>
                <span>
                    Super Vanny
                </span>

                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarSupportedContent">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <a className="nav-link active" aria-current="page" href="/">Início</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="/categorias">Categorias</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="/produtos">Produtos</a>
                                </li>
                            </ul>
                        </div>
                    </div>
                </nav>
            </header>

            <div className="cotainer-md">
                <Outlet />
            </div>

            <footer>
                <span>
                    &copy; 2026 Super Vanny. Todos os direitos reservados.
                </span>
            </footer>

        </>
    )
}

export default Layout