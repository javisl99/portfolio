import assert from "node:assert/strict";

const baseUrl = (process.env.SEO_BASE_URL ?? "http://localhost:3001").replace(/\/$/, "");
const failures = [];
let sitemapUrls = [];

async function check(name, callback) {
  try {
    await callback();
    console.log(`✓ ${name}`);
  } catch (error) {
    failures.push(`${name}: ${error.message}`);
    console.error(`✗ ${name}`);
  }
}

async function fetchWithoutRedirect(pathname) {
  return fetch(`${baseUrl}${pathname}`, { redirect: "manual" });
}

function getMetaContent(html, property) {
  const escapedProperty = property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp(
    `<meta[^>]+(?:property|name)=["']${escapedProperty}["'][^>]+content=["']([^"']+)["'][^>]*>`,
    "i",
  );

  return html.match(pattern)?.[1];
}

await check("the root permanently redirects to the Spanish homepage", async () => {
  const response = await fetchWithoutRedirect("/");

  assert.equal(response.status, 308);
  assert.equal(new URL(response.headers.get("location"), baseUrl).pathname, "/es");
});

for (const locale of ["es", "en"]) {
  await check(`/${locale} exposes Javier Sánchez Lancha as the page author`, async () => {
    const response = await fetch(`${baseUrl}/${locale}`);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, /Javier Sánchez Lancha/);
    assert.equal(getMetaContent(html, "author"), "Javier Sánchez Lancha");
    assert.match(html, /"@type":"Person"/);
  });

  await check(`/${locale}/about declares a profile page for Javier Sánchez Lancha`, async () => {
    const response = await fetch(`${baseUrl}/${locale}/about`);
    const html = await response.text();

    assert.equal(response.status, 200);
    assert.match(html, /"@type":"ProfilePage"/);
    assert.match(html, /"mainEntity":\{"@type":"Person"/);
    assert.match(html, /Javier Sánchez Lancha/);
  });

  await check(`/${locale}/cv permanently redirects to its PDF`, async () => {
    const response = await fetchWithoutRedirect(`/${locale}/cv`);
    const expectedPath = `/cv/Javier_Sanchez_Lancha_Master_CV_${locale.toUpperCase()}.pdf`;

    assert.equal(response.status, 308);
    assert.equal(new URL(response.headers.get("location") ?? "", baseUrl).pathname, expectedPath);

    const pdf = await fetch(new URL(expectedPath, baseUrl));
    assert.equal(pdf.status, 200);
    assert.match(pdf.headers.get("content-type") ?? "", /^application\/pdf/);
    assert.equal(Buffer.from(await pdf.arrayBuffer()).subarray(0, 5).toString(), "%PDF-");
  });

  await check(`the legacy ${locale} CV URL permanently redirects to the master PDF`, async () => {
    const language = locale.toUpperCase();
    const response = await fetchWithoutRedirect(`/cv/Javier-Sanchez-Lancha-CV-${language}.pdf`);
    const expectedPath = `/cv/Javier_Sanchez_Lancha_Master_CV_${language}.pdf`;

    assert.equal(response.status, 308);
    assert.equal(new URL(response.headers.get("location") ?? "", baseUrl).pathname, expectedPath);
  });

  await check(`/${locale} download links use the matching master CV`, async () => {
    const expectedPath = `/cv/Javier_Sanchez_Lancha_Master_CV_${locale.toUpperCase()}.pdf`;
    const paths = [
      `/${locale}`,
      `/${locale}/contact`,
      `/${locale}/projects/buildingcenter-incidental-evolutivo`,
      `/${locale}/projects/claro-peru-standard-customizations`,
      `/${locale}/projects/flecha-extreme-backoffice`,
      `/${locale}/projects/airbus-b2b-foundation`,
    ];

    for (const path of paths) {
      const response = await fetch(new URL(path, baseUrl));
      const html = await response.text();
      const pdfLinks = [...html.matchAll(/<a\b[^>]*href="([^"]+\.pdf)"[^>]*>/g)].map((match) => match[1]);

      assert.equal(response.status, 200, path);
      assert.ok(pdfLinks.length > 0, `No PDF download link on ${path}`);
      assert.ok(pdfLinks.every((link) => link === expectedPath), `Unexpected PDF link on ${path}`);
    }
  });

  await check(`/${locale} exposes reachable social images`, async () => {
    const pageResponse = await fetch(`${baseUrl}/${locale}`);
    const html = await pageResponse.text();
    const imageUrls = [
      getMetaContent(html, "og:image"),
      getMetaContent(html, "twitter:image"),
    ];

    assert.equal(pageResponse.status, 200);
    assert.ok(imageUrls.every(Boolean), "missing Open Graph or Twitter image metadata");
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];
    assert.ok(canonical, "missing canonical URL");

    for (const imageUrl of imageUrls) {
      const imagePath = new URL(imageUrl, baseUrl);
      assert.equal(imagePath.origin, new URL(canonical).origin, "social image must use the canonical origin");
      const imageResponse = await fetch(new URL(`${imagePath.pathname}${imagePath.search}`, baseUrl));

      assert.equal(imageResponse.status, 200, `${imageUrl} returned ${imageResponse.status}`);
      assert.match(imageResponse.headers.get("content-type") ?? "", /^image\//);
    }
  });
}

for (const locale of ["es", "en"]) {
  await check(`/${locale} serves a localized, non-indexable 404`, async () => {
    const response = await fetch(`${baseUrl}/${locale}/missing-page`);
    const html = await response.text();

    assert.equal(response.status, 404);
    assert.match(html, /<meta name="robots" content="noindex"/i);
  });
}

await check("an unmatched root path serves the branded global 404", async () => {
  const response = await fetch(`${baseUrl}/missing-page`);
  const html = await response.text();

  assert.equal(response.status, 404);
  assert.match(html, /Este enlace no lleva a ninguna parte\./);
  assert.match(html, /<meta name="robots" content="noindex"/i);
});

await check("the sitemap declares language alternates without unreliable lastmod values", async () => {
  const response = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemap = await response.text();

  assert.equal(response.status, 200);
  assert.match(sitemap, /xmlns:xhtml=/);
  assert.match(sitemap, /hreflang="es"/);
  assert.match(sitemap, /hreflang="en"/);
  assert.match(sitemap, /hreflang="x-default"/);
  assert.doesNotMatch(sitemap, /<lastmod>/);

  sitemapUrls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(sitemapUrls.length, 18);
});

await check("every sitemap page is indexable and self-canonical", async () => {
  for (const url of sitemapUrls) {
    const response = await fetch(new URL(new URL(url).pathname, baseUrl));
    const html = await response.text();
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/i)?.[1];

    assert.equal(response.status, 200, `${url} returned ${response.status}`);
    assert.equal(canonical, url, `${url} declares ${canonical ?? "no canonical"}`);
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
  }
});

if (failures.length > 0) {
  console.error("\nSEO smoke test failures:");
  for (const failure of failures) {
    console.error(`- ${failure}`);
  }
  process.exit(1);
}

console.log(`\nSEO smoke tests passed against ${baseUrl}`);
