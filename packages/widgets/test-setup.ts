// happy-dom reports quirks mode; KaTeX refuses to render unless the page is in standards mode,
// which the real app always is (index.html has a doctype).
Object.defineProperty(document, 'compatMode', { configurable: true, get: () => 'CSS1Compat' })
