import React, { useMemo } from 'react';
import { marked } from 'marked';
import '../styles/MarkdownPreview.css';

function MarkdownPreview({ content }) {
  const renderedHTML = useMemo(() => {
    try {
      return marked.parse(content || '');
    } catch (error) {
      console.error('Error parsing markdown:', error);
      return '<p style="color: #999;">Invalid markdown</p>';
    }
  }, [content]);

  return (
    <div className="markdown-preview-component">
      <div className="preview-label">📄 Preview</div>
      <div
        className="markdown-preview"
        dangerouslySetInnerHTML={{ __html: renderedHTML }}
      />
    </div>
  );
}

export default MarkdownPreview;
