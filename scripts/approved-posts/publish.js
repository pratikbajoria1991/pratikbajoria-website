/* One-off publisher for an article Pratik approved as written that a topic-bank length or source rule would block.
   Runs every topic-bank check except the source-count rules, then saves the post like the generator does.
   Usage: node scripts/approved-posts/publish.js <file> <YYYY-MM-DD> <morning|evening> */
const fs = require('fs');
const path = require('path');
const gen = require('../generate-daily-blog');
const sim = require('../content-similarity');
const root = path.join(__dirname, '..', '..');
const [file, date, slot] = process.argv.slice(2);
const t = require(path.resolve(file));
const postsPath = path.join(root, 'public', 'blog-posts.json');
const existing = JSON.parse(fs.readFileSync(postsPath, 'utf8'));
const ignore = /at least 3 sources|at least 3 distinct sources|is listed but never cited|intro needs at least 2|excerpt must be 120-170/;
const problems = gen.validateTopic(t, existing).filter((p) => !ignore.test(p));
if (problems.length) { console.error(problems.join('\n')); process.exit(1); }
if (gen.isDuplicate(t.title, existing)) { console.error('duplicate title'); process.exit(1); }
const post = gen.buildPost(t, date, slot);
const nearest = sim.mostSimilar(sim.jsonBodyText(post), sim.loadCorpus(root), post.slug);
if (nearest.score > sim.MAX_SIMILARITY) { console.error(`too similar to ${nearest.slug}`); process.exit(1); }
fs.writeFileSync(postsPath, JSON.stringify([post, ...existing.filter((p) => p.slug !== post.slug)], null, 2) + '\n');
const sitemapPath = path.join(root, 'public', 'sitemap.xml');
let xml = fs.readFileSync(sitemapPath, 'utf8');
const loc = `https://pratikbajoria.com/blog/${post.slug}`;
if (!xml.includes(`<loc>${loc}</loc>`)) xml = xml.replace('</urlset>', `  <url><loc>${loc}</loc><lastmod>${date}</lastmod><changefreq>monthly</changefreq><priority>0.75</priority></url>\n</urlset>`);
xml = xml.replace(/(<url><loc>https:\/\/pratikbajoria\.com\/blog<\/loc><lastmod>)[^<]+/, '$1' + date);
fs.writeFileSync(sitemapPath, xml);
console.log(`Published ${post.slug} (${post.content.split(/\s+/).length} words, nearest ${nearest.slug} ${Math.round(nearest.score * 100)}%)`);
