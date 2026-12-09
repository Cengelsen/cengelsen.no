const PDF_MAGIC = '%PDF';

export function cvPdfHref(profileId: string, lang: string): string {
	return `/pdf/cv-${profileId}-${lang}.pdf`;
}

export function cvPdfFilename(profileId: string, lang: string): string {
	return `cv-${profileId}-${lang}.pdf`;
}

function isPdfBytes(bytes: Uint8Array): boolean {
	if (bytes.length < 4) return false;
	const prefix = String.fromCharCode(bytes[0], bytes[1], bytes[2], bytes[3]);
	return prefix === PDF_MAGIC;
}

/** Fetch static CV PDF and save with application/pdf so the file is a real PDF. */
export async function downloadCvPdf(href: string, filename: string): Promise<boolean> {
	const response = await fetch(href);
	if (!response.ok) return false;

	const data = await response.arrayBuffer();
	const bytes = new Uint8Array(data);
	if (!isPdfBytes(bytes)) return false;

	const blob = new Blob([data], { type: 'application/pdf' });
	const objectUrl = URL.createObjectURL(blob);

	try {
		const link = document.createElement('a');
		link.href = objectUrl;
		link.download = filename.endsWith('.pdf') ? filename : `${filename}.pdf`;
		link.type = 'application/pdf';
		link.rel = 'noopener';
		document.body.appendChild(link);
		link.click();
		link.remove();
	} finally {
		URL.revokeObjectURL(objectUrl);
	}

	return true;
}