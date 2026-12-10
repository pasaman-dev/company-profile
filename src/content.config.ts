import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const withFallback = (fallback: string) =>
  z
    .string()
    .nullish()
    .transform((v) => (v && v.trim() ? v : fallback));

const settings = defineCollection({
  loader: glob({ pattern: 'settings.json', base: './src/content/site' }),
  schema: z.object({
    site_name: z.string(),
    home_title: withFallback('Pasamandev: Komunitas Digital Anak Nagari Pasaman'),
    tagline: z.string(),
    subtitle: z.string(),
    site_description: z.string(),
    logo: withFallback('/images/brand/logo.png'),
    logo_white: withFallback('/images/brand/logo-white.png'),
    hero_door_left: withFallback('/images/brand/door-left.png'),
    hero_door_right: withFallback('/images/brand/door-right.png'),
    og_image: withFallback('/images/brand/logo.png'),
    google_site_verification: z
      .string()
      .nullish()
      .transform((v) => (v && v.trim() ? v.trim() : '')),
    about_heading: withFallback('Yang kami kerjakan'),
    about_description: withFallback(
      'Kami bertemu rutin untuk belajar teknologi bersama. Hasilnya kami bagikan lewat tulisan dan kami pakai untuk mendorong literasi digital warga.'
    ),
    search_placeholder: withFallback('Coba: paspor, rumah sakit, air panas'),
    doors_heading: withFallback('Butuh apa hari ini?'),
    doors_lead: withFallback(
      'Pintu Pasaman adalah direktori yang kami susun dari situs resmi dan media lokal. Cari langsung, atau pilih salah satu pintu.'
    ),
    map_heading: withFallback('Peta 12 kecamatan'),
    map_lead: withFallback(
      'Pilih kecamatan untuk melihat layanan dan tempat yang sudah tercatat. Tinggi pilar menunjukkan jumlah info, dan dinding oranye menandai garis khatulistiwa (0°).'
    ),
    projects_heading: withFallback('Yang sedang kami bangun'),
    join_url: withFallback('#'),
    suggest_url: withFallback('#'),
    community_heading: z.string(),
    community_description: z.string(),
    socials: z.array(
      z.object({
        name: z.string(),
        url: z.string(),
      })
    ),
    projects_page_title: withFallback('Project Pasamandev'),
    projects_page_lead: withFallback(
      'Website, peta, dan data yang kami kerjakan untuk warga Pasaman dan mitra lokal.'
    ),
    projects_page_description: withFallback(
      'Project Pasamandev: direktori layanan Pintu Pasaman, peta 12 kecamatan, ringkasan data Pasaman, dan website untuk mitra lokal.'
    ),
    articles_page_title: withFallback('Artikel & Catatan'),
    articles_page_lead: withFallback(
      'Catatan belajar, perkembangan teknologi, dan pengalaman membangun karya digital dari Pasaman.'
    ),
    articles_page_description: withFallback(
      'Artikel komunitas Pasamandev tentang belajar coding, karier IT, dan perkembangan teknologi, ditulis dari Pasaman, Sumatera Barat.'
    ),
    gallery_page_title: withFallback('Galeri Kegiatan'),
    gallery_page_lead: withFallback(
      'Potret pertemuan, workshop, ngoding bareng, dan kolaborasi komunitas anak nagari di Kabupaten Pasaman.'
    ),
    gallery_page_description: withFallback(
      'Dokumentasi meetup, ngoding bareng, sharing session, dan workshop komunitas Pasamandev di Kabupaten Pasaman.'
    ),
    events_page_title: withFallback('Kegiatan & Agenda'),
    events_page_lead: withFallback(
      'Jadwal pertemuan rutin, workshop, sesi berbagi, dan arsip kegiatan komunitas Pasamandev.'
    ),
    events_page_description: withFallback(
      'Agenda pertemuan, workshop, ngoding bareng, dan arsip kegiatan komunitas digital Pasamandev di Kabupaten Pasaman.'
    ),
    footer_location: z.string(),
    footer_disclaimer: z.string(),
  }),
});

const facts = defineCollection({
  loader: glob({ pattern: 'facts.json', base: './src/content/site' }),
  schema: z.object({
    heading: z.string(),
    lead: z.string(),
    source: z.string(),
    items: z.array(
      z.object({
        value: z.string(),
        description: z.string(),
      })
    ),
  }),
});

const doors = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/doors' }),
  schema: z.object({
    id: z.string(),
    order: z.number(),
    title: z.string(),
    icon: z.enum(['building', 'heart', 'mountain', 'news', 'chart']),
    size: z.enum(['normal', 'small']).nullish(),
    line: z.string(),
    intro: z.string(),
    items: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
        url: z.string().nullish(),
        domain: z.string().nullish(),
        tel: z.string().nullish(),
        kecamatan: z.string().nullish(),
      })
    ),
  }),
});

const kecamatan = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/kecamatan' }),
  schema: z.object({
    id: z.string(),
    key: z.string(),
    order: z.number(),
    name: z.string(),
    lat: z.number(),
    lon: z.number(),
    center: z
      .string()
      .nullish()
      .transform((v) => v ?? ''),
    desc: z.string(),
    spots: z
      .array(z.string())
      .nullish()
      .transform((v) => v ?? []),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string(),
    project_type: z.enum(['web_app', 'mobile_app', 'open_source', 'data', 'ui_ux']),
    status: z.enum(['building', 'beta', 'active', 'completed', 'planning', 'maintenance']),
    featured: z
      .boolean()
      .nullish()
      .transform((v) => v ?? false),
    cover: z.string().nullish(),
    demo_url: z.string().nullish(),
    repo_url: z.string().nullish(),
    features: z
      .array(z.string())
      .nullish()
      .transform((v) => v ?? []),
    tech_stack: z
      .array(
        z.object({
          name: z.string(),
          logo: z.string().nullish(),
        })
      )
      .nullish()
      .transform((v) => v ?? []),
  }),
});

const articles = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    excerpt: z.string(),
    category: z.enum(['karier', 'belajar', 'produk', 'teknologi']),
    author_name: withFallback('Tim Pasamandev'),
    featured: z
      .boolean()
      .nullish()
      .transform((v) => v ?? false),
    featured_image: z.string().nullish(),
  }),
});

const gallery = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/gallery' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    image: z.string(),
    caption: z.string().nullish(),
    featured: z
      .boolean()
      .nullish()
      .transform((v) => v ?? false),
  }),
});

const about = defineCollection({
  loader: glob({ pattern: 'about.json', base: './src/content/site' }),
  schema: z.object({
    page_title: z.string(),
    page_lead: z.string(),
    page_description: z.string(),
    story_heading: z.string(),
    story_paragraphs: z.array(z.string()),
    pillars_heading: z.string(),
    pillars: z.array(
      z.object({
        title: z.string(),
        description: z.string(),
      })
    ),
    contribute_heading: z.string(),
    contribute_lead: z.string(),
    contribute_paths: z.array(
      z.object({
        role: z.string(),
        title: z.string(),
        description: z.string(),
        action_label: z.string(),
        action_url: z.string().nullish(),
      })
    ),
    collab_heading: z.string(),
    collab_description: z.string(),
    contact_email: z.string().nullish(),
    repo_url: withFallback('https://github.com/pasaman-dev/company-profile'),
  }),
});

const events = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/events' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    time: z.string().nullish(),
    location: z.string(),
    format: z.enum(['offline', 'online', 'hybrid']).default('offline'),
    status: z.enum(['upcoming', 'open', 'completed']).default('upcoming'),
    excerpt: z.string(),
    register_url: z.string().nullish(),
    cover: z.string().nullish(),
    featured: z
      .boolean()
      .nullish()
      .transform((v) => v ?? false),
  }),
});

export const collections = {
  settings,
  facts,
  about,
  doors,
  kecamatan,
  projects,
  articles,
  gallery,
  events,
};
