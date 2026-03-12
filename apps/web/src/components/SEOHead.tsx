import { useEffect } from 'react';

interface SEOHeadProps {
    title?: string;
    description?: string;
    ogTitle?: string;
    ogDescription?: string;
    ogImage?: string;
    canonical?: string;
}

/**
 * SEOHead — dynamically updates document <head> meta tags per route.
 * Restores defaults on unmount.
 */
export function SEOHead({
    title,
    description,
    ogTitle,
    ogDescription,
    ogImage,
    canonical,
}: SEOHeadProps) {
    useEffect(() => {
        const defaultTitle = 'Mirror — Where Trust Is Earned, Not Curated';
        const defaultDesc = 'A behavioral trust network for authentic human connection. 60+ self-discovery tools. 90-day journey.';

        // Title
        if (title) {
            document.title = `${title} — Mirror`;
        }

        // Meta description
        const metaDesc = document.querySelector('meta[name="description"]');
        const prevDesc = metaDesc?.getAttribute('content') || '';
        if (description && metaDesc) {
            metaDesc.setAttribute('content', description);
        }

        // OG tags
        const setMeta = (property: string, content: string) => {
            let el = document.querySelector(`meta[property="${property}"]`);
            if (!el) {
                el = document.createElement('meta');
                el.setAttribute('property', property);
                document.head.appendChild(el);
            }
            el.setAttribute('content', content);
        };

        if (ogTitle || title) setMeta('og:title', ogTitle || `${title} — Mirror`);
        if (ogDescription || description) setMeta('og:description', ogDescription || description || defaultDesc);
        if (ogImage) setMeta('og:image', ogImage);

        // Canonical
        let canonicalEl = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
        if (canonical) {
            if (!canonicalEl) {
                canonicalEl = document.createElement('link');
                canonicalEl.rel = 'canonical';
                document.head.appendChild(canonicalEl);
            }
            canonicalEl.href = canonical;
        }

        // Cleanup: restore defaults
        return () => {
            document.title = defaultTitle;
            if (metaDesc) metaDesc.setAttribute('content', prevDesc || defaultDesc);
        };
    }, [title, description, ogTitle, ogDescription, ogImage, canonical]);

    return null;
}

export default SEOHead;
