import { useState } from 'react';

export default function PDFDownload({ families = [], members = {} }) {
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedFamily, setSelectedFamily] = useState('all');

  const generatePDF = async () => {
    setIsGenerating(true);
    
    try {
      // Dynamic import for jsPDF
      const { jsPDF } = await import('jspdf');
      
      const doc = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4'
      });

      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 15;
      let yPos = margin;

      // Header
      doc.setFillColor(44, 24, 16);
      doc.rect(0, 0, pageWidth, 35, 'F');
      
      doc.setTextColor(249, 240, 225);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('Maveneka Sarirambi', pageWidth / 2, 18, { align: 'center' });
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text('Family Tree Archive', pageWidth / 2, 28, { align: 'center' });

      // Date
      doc.setTextColor(100, 100, 100);
      doc.setFontSize(10);
      doc.text(`Generated: ${new Date().toLocaleDateString()}`, pageWidth / 2, 45, { align: 'center' });

      yPos = 55;

      const familiesToExport = selectedFamily === 'all' 
        ? families 
        : families.filter(f => f.id === selectedFamily);

      for (const family of familiesToExport) {
        // Check if we need a new page
        if (yPos > pageHeight - 60) {
          doc.addPage();
          yPos = margin;
        }

        // Family Header
        doc.setFillColor(parseInt(family.color.slice(1, 3), 16), 
                        parseInt(family.color.slice(3, 5), 16), 
                        parseInt(family.color.slice(5, 7), 16));
        doc.rect(margin, yPos, pageWidth - 2 * margin, 12, 'F');
        
        doc.setTextColor(255, 255, 255);
        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(`${family.name} Family`, margin + 5, yPos + 8);
        
        yPos += 18;

        // Ancestor info
        doc.setTextColor(60, 60, 60);
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(`Ancestor: ${family.ancestor}`, margin + 5, yPos);
        yPos += 6;

        if (family.description) {
          const descLines = doc.splitTextToSize(family.description, pageWidth - 2 * margin - 10);
          doc.text(descLines, margin + 5, yPos);
          yPos += descLines.length * 5 + 5;
        }

        // Members
        const familyMembers = members[family.id] || [];
        
        if (familyMembers.length > 0) {
          yPos += 5;
          
          // Members Header
          doc.setFillColor(240, 240, 240);
          doc.rect(margin, yPos, pageWidth - 2 * margin, 8, 'F');
          doc.setTextColor(40, 40, 40);
          doc.setFontSize(10);
          doc.setFont('helvetica', 'bold');
          doc.text('Members', margin + 5, yPos + 5.5);
          yPos += 12;

          for (const member of familyMembers) {
            // Check if we need a new page
            if (yPos > pageHeight - 30) {
              doc.addPage();
              yPos = margin;
            }

            // Member row
            doc.setDrawColor(220, 220, 220);
            doc.line(margin, yPos, pageWidth - margin, yPos);
            
            doc.setTextColor(30, 30, 30);
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.text(member.name, margin + 5, yPos + 5);
            
            doc.setFont('helvetica', 'normal');
            doc.setFontSize(8);
            doc.setTextColor(100, 100, 100);
            
            const details = [];
            if (member.generation) details.push(`Gen: ${member.generation}`);
            if (member.dob) details.push(`Born: ${member.dob}`);
            if (member.dod) details.push(`Died: ${member.dod}`);
            if (member.role) details.push(member.role);
            
            doc.text(details.join(' | '), margin + 5, yPos + 10);
            
            yPos += 18;
          }
        }

        yPos += 15;
      }

      // Footer on last page
      const totalPages = doc.internal.getNumberOfPages();
      for (let i = 1; i <= totalPages; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text(
          `Page ${i} of ${totalPages} | Maveneka Sarirambi Family Archive`,
          pageWidth / 2,
          pageHeight - 10,
          { align: 'center' }
        );
      }

      // Save the PDF
      const fileName = selectedFamily === 'all' 
        ? `Sarirambi-Family-Tree-${new Date().toISOString().split('T')[0]}.pdf`
        : `${selectedFamily}-Family-Tree-${new Date().toISOString().split('T')[0]}.pdf`;
      
      doc.save(fileName);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div style={{
      background: '#fff',
      border: '1px solid #DDD0B8',
      borderRadius: 8,
      padding: '24px',
      marginTop: 20
    }}>
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 20
      }}>
        <span style={{ fontSize: 32 }}>📄</span>
        <div>
          <h3 style={{
            margin: 0,
            fontSize: 18,
            fontFamily: "'Playfair Display', serif",
            color: '#2C1810'
          }}>
            Download Family Tree
          </h3>
          <p style={{
            margin: '4px 0 0',
            fontSize: 13,
            color: '#7A6050'
          }}>
            Export the complete family tree as a PDF document
          </p>
        </div>
      </div>

      <div style={{
        display: 'flex',
        gap: 12,
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        <select
          value={selectedFamily}
          onChange={(e) => setSelectedFamily(e.target.value)}
          style={{
            padding: '10px 14px',
            border: '1px solid #DDD0B8',
            borderRadius: 4,
            fontSize: 14,
            minWidth: 180,
            background: '#fff'
          }}
        >
          <option value="all">All Families</option>
          {families.map(family => (
            <option key={family.id} value={family.id}>
              {family.name} Family
            </option>
          ))}
        </select>

        <button
          onClick={generatePDF}
          disabled={isGenerating}
          style={{
            padding: '10px 24px',
            background: isGenerating ? '#95a5a6' : '#3498db',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            fontSize: 14,
            fontWeight: 600,
            cursor: isGenerating ? 'not-allowed' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            transition: 'background 0.2s'
          }}
        >
          {isGenerating ? (
            <>⏳ Generating...</>
          ) : (
            <>📥 Download PDF</>
          )}
        </button>
      </div>

      <p style={{
        margin: '16px 0 0',
        fontSize: 11,
        color: '#888',
        fontStyle: 'italic'
      }}>
        The PDF will include all family members, generations, birth/death dates, and historical notes.
      </p>
    </div>
  );
}
