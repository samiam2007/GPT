import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

export async function exportToPDF(element: HTMLElement, filename: string): Promise<void> {
  try {
    // Capture the element as canvas
    const canvas = await html2canvas(element, {
      scale: 2, // Higher quality
      useCORS: true, // Allow cross-origin images
      logging: false,
      backgroundColor: '#ffffff'
    })

    // Calculate PDF dimensions (8.5 x 11 inches)
    const imgWidth = 8.5
    const imgHeight = 11

    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'in',
      format: 'letter'
    })

    // Add image to PDF
    const imgData = canvas.toDataURL('image/jpeg', 0.95)
    pdf.addImage(imgData, 'JPEG', 0, 0, imgWidth, imgHeight)

    // Download the PDF
    const sanitizedFilename = filename.replace(/[^a-z0-9]/gi, '_').toLowerCase()
    pdf.save(`flyer_${sanitizedFilename}.pdf`)
  } catch (error) {
    console.error('Error exporting to PDF:', error)
    throw error
  }
}

export async function exportToImage(element: HTMLElement, filename: string): Promise<void> {
  try {
    // Capture the element as canvas
    const canvas = await html2canvas(element, {
      scale: 3, // Very high quality for images
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff'
    })

    // Convert to blob and download
    canvas.toBlob((blob) => {
      if (!blob) {
        throw new Error('Failed to create image blob')
      }

      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      const sanitizedFilename = filename.replace(/[^a-z0-9]/gi, '_').toLowerCase()
      link.download = `flyer_${sanitizedFilename}.png`
      link.href = url
      link.click()
      URL.revokeObjectURL(url)
    }, 'image/png', 1.0)
  } catch (error) {
    console.error('Error exporting to image:', error)
    throw error
  }
}
