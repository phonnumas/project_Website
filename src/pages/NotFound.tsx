import { Link } from 'react-router-dom';

export default function NotFound() {
    return (
        <main className="not-found-page">
            <div className="container">
                <h1>Page introuvable</h1>
                <p>La page que vous recherchez n’existe pas ou a été déplacée.</p>
                <Link to="/" className="not-found-link">Retour à l’accueil</Link>
            </div>
        </main>
    );
}
