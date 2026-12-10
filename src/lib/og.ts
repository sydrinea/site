/** The URL of the Open Graph image that the generator at `og.<domain>` renders for a page. */
export function ogImageUrl(domain: string, title: string, description: string): string {
  const query = `title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`;
  return `https://og.${domain}?${query}`;
}
