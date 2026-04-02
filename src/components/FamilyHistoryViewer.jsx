import { useState, useEffect, useCallback } from 'react';
import { supabase } from '../lib/supabase';
import './FamilyHistoryViewer.css';

export default function FamilyHistoryViewer() {
  const [pdfUrl, setPdfUrl] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [metadata, setMetadata] = useState(null);
  const [downloadLoading, setDownloadLoading] = useState(false);

  // Fetch PDF URL and metadata
  const fetchPdfInfo = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Get current PDF document info
      const { data: pdfData, error: pdfError } = await supabase
        .rpc('get_current_pdf_document');

      if (pdfError) {
        // Fallback: try to get from pdf_documents table
        const { data: fallbackData, error: fallbackError } = await supabase
          .from('pdf_documents')
          .select('*')
          .eq('is_current', true)
          .order('version', { ascending: false })
          .limit(1)
          .single();

        if (fallbackError || !fallbackData) {
          throw new Error('No PDF document found');
        }

        setMetadata(fallbackData);
        // Generate signed URL for the PDF
        const { data: urlData, error: urlError } = await supabase
          .storage
          .from('family-history')
          .getPublicUrl(fallbackData.storage_path.split('/').pop());

        if (urlError) {
          throw new Error('Failed to get PDF URL');
        }

        setPdfUrl(urlData.publicUrl);
      } else if (pdfData && pdfData.length > 0) {
        const pdfInfo = pdfData[0];
        setMetadata(pdfInfo);

        // Generate signed URL
        const { data: urlData, error: urlError } = await supabase
          .storage
          .from('family-history')
          .getPublicUrl(pdfInfo.storage_path.split('/').pop());

        if (urlError) {
          throw new Error('Failed to get PDF URL');
        }

        setPdfUrl(urlData.publicUrl);
      }
    } catch (err) {
      console.error('Error fetching PDF:', err);
      // Try direct file path as fallback for development
      setPdfUrl('/DOC-20250513-WA0009..pdf');
      setError(null); // Don't show error, use fallback
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPdfInfo();
  }, [fetchPdfInfo]);

  // Download PDF handler
  const handleDownload = async () => {
    setDownloadLoading(true);
    try {
      if (pdfUrl) {
        // Create a download link
        const link = document.createElement('a');
        link.href = pdfUrl;
        link.download = metadata?.title 
          ? `${metadata.title.replace(/\s+/g, '-')}.pdf` 
          : 'Maveneka-Sarirambi-Family-History.pdf';
        link.target = '_blank';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }
    } catch (err) {
      console.error('Download error:', err);
      alert('Failed to download PDF. Please try again.');
    } finally {
      setDownloadLoading(false);
    }
  };

  // Refresh PDF data
  const handleRefresh = () => {
    fetchPdfInfo();
  };

  if (loading) {
    return (
      <div className="pdf-viewer-container">
        <div className="pdf-viewer-loading">
          <div className="loading-spinner"></div>
          <p>Loading Family History Document...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pdf-viewer-container">
      <div className="pdf-viewer-header">
        <div className="pdf-viewer-title-section">
          <h2>📜 Family History Archive</h2>
          {metadata && (
            <div className="pdf-viewer-metadata">
              <span className="metadata-title">{metadata.title}</span>
              {metadata.description && (
                <span className="metadata-description">{metadata.description}</span>
              )}
              {metadata.created_at && (
                <span className="metadata-date">
                  Last updated: {new Date(metadata.created_at).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
              )}
            </div>
          )}
        </div>
        
        <div className="pdf-viewer-actions">
          <button 
            className="pdf-action-btn refresh-btn"
            onClick={handleRefresh}
            title="Refresh PDF"
          >
            🔄 Refresh
          </button>
          <button 
            className="pdf-action-btn download-btn"
            onClick={handleDownload}
            disabled={downloadLoading || !pdfUrl}
            title="Download latest PDF"
          >
            {downloadLoading ? '⏳ Preparing...' : '📥 Download PDF'}
          </button>
        </div>
      </div>

      {error && (
        <div className="pdf-viewer-error">
          <p>⚠️ {error}</p>
        </div>
      )}

      <div className="pdf-viewer-content">
        {pdfUrl ? (
          <iframe
            src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`}
            title="Family History Document"
            className="pdf-iframe"
          />
        ) : (
          <div className="pdf-not-available">
            <p>📄 No PDF document available</p>
            <p className="help-text">
              Upload a family history document to Supabase Storage to view it here.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
