import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function DocumentPage() {
  const { page, lang } = useParams();
  const [htmlContent, setHtmlContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadHtml = async () => {
      try {
        // Construct the path to the HTML file
        const htmlPath = `/htmls/${page}-${lang}.html`;
        const response = await fetch(htmlPath);

        if (!response.ok) {
          throw new Error(`Failed to load ${htmlPath}`);
        }

        const html = await response.text();
        setHtmlContent(html);
        setLoading(false);
      } catch (err) {
        console.error('Error loading HTML:', err);
        setError(err.message);
        setLoading(false);
      }
    };

    loadHtml();
  }, [page, lang]);

  // Update page title
  useEffect(() => {
    const titles = {
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      subscription: 'Subscription Information'
    };
    document.title = titles[page] || 'Unbroken';
  }, [page]);

  if (loading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#0d0f12',
        color: '#e8eaf0',
        fontFamily: 'DM Sans, sans-serif'
      }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '100vh',
        background: '#0d0f12',
        color: '#e8eaf0',
        fontFamily: 'DM Sans, sans-serif',
        textAlign: 'center',
        padding: '2rem'
      }}>
        <h1>Page Not Found</h1>
        <p>The requested page could not be loaded.</p>
        <p style={{ color: '#7a8394', marginTop: '1rem' }}>
          <a href="/unbroken/privacy/en" style={{ color: '#4ade80' }}>
            Go to Privacy Policy (English)
          </a>
        </p>
      </div>
    );
  }

  return (
    <div
      dangerouslySetInnerHTML={{ __html: htmlContent }}
    />
  );
}
