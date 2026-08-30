import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

type SeoDetails = {
    title: string;
    description: string;
};

const siteName = 'Regards sur Bangkok';

const pages: Record<string, SeoDetails> = {
    '/': {
        title: 'Découvrez les quartiers de Bangkok | Regards sur Bangkok',
        description: 'Découvrez Nang Loeng, Ban Chang Mai, Khlong Lat Mayom, Talat Noi et Kudi Chin, cinq communautés historiques et culturelles de Bangkok.',
    },
    '/nang-loeng': {
        title: 'Nang Loeng : histoire, culture et gastronomie | Regards sur Bangkok',
        description: 'Découvrez la communauté historique de Nang Loeng, son marché, sa gastronomie, son patrimoine culturel et les moyens de s’y rendre.',
    },
    '/ban-chang-mai': {
        title: 'Ban Chang Mai et les artisans du bois | Regards sur Bangkok',
        description: 'Explorez Ban Chang Mai, la communauté des artisans du bois de Bang Pho, ses créations, son mode de vie et son patrimoine.',
    },
    '/khlong-lat-mayom': {
        title: 'Marché flottant de Khlong Lat Mayom | Regards sur Bangkok',
        description: 'Préparez votre visite du marché flottant de Khlong Lat Mayom et découvrez ses produits locaux, sa culture et son mode de vie traditionnel.',
    },
    '/talat-noi': {
        title: 'Talat Noi : quartier historique de Bangkok | Regards sur Bangkok',
        description: 'Découvrez Talat Noi, son architecture sino-thaïlandaise, son street art, ses spécialités locales et son histoire vieille de plus de 200 ans.',
    },
    '/kudi-chin': {
        title: 'Kudi Chin : patrimoine portugais de Bangkok | Regards sur Bangkok',
        description: 'Explorez Kudi Chin, une communauté multiculturelle au bord du Chao Phraya, célèbre pour son patrimoine portugais et sa gastronomie.',
    },
    '/contact': {
        title: 'Équipe de réalisation | Regards sur Bangkok',
        description: 'Découvrez l’équipe à l’origine de Regards sur Bangkok, un projet consacré au patrimoine et aux communautés historiques de Bangkok.',
    },
};

function setMeta(name: string, content: string, attribute: 'name' | 'property' = 'name') {
    let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${name}"]`);

    if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, name);
        document.head.appendChild(element);
    }

    element.content = content;
}

export default function RouteSeo() {
    const { pathname } = useLocation();

    useEffect(() => {
        const normalizedPath = pathname !== '/' ? pathname.replace(/\/+$/, '') : '/';
        const page = pages[normalizedPath];
        const fallback: SeoDetails = {
            title: `Page introuvable | ${siteName}`,
            description: 'Cette page est introuvable. Revenez à l’accueil pour découvrir les communautés historiques de Bangkok.',
        };
        const seo = page ?? fallback;
        const configuredUrl = import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, '');
        const siteUrl = configuredUrl || window.location.origin;
        const canonicalUrl = `${siteUrl}${normalizedPath === '/' ? '/' : normalizedPath}`;

        document.documentElement.lang = 'fr';
        document.title = seo.title;
        setMeta('description', seo.description);
        setMeta('robots', page ? 'index, follow' : 'noindex, follow');
        setMeta('og:title', seo.title, 'property');
        setMeta('og:description', seo.description, 'property');
        setMeta('og:type', 'website', 'property');
        setMeta('og:site_name', siteName, 'property');
        setMeta('og:locale', 'fr_FR', 'property');
        setMeta('og:url', canonicalUrl, 'property');
        setMeta('twitter:card', 'summary_large_image');
        setMeta('twitter:title', seo.title);
        setMeta('twitter:description', seo.description);

        let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = canonicalUrl;
    }, [pathname]);

    return null;
}
