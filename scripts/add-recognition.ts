// Adds the December 2026 Certificate of Recognition content to Sanity.
// Run: npx sanity exec scripts/add-recognition.ts --with-user-token
//
// The post and photo album are created as DRAFTS. The "Recognition" document
// (homepage + About page sections) is created published.
// Safe to run again: documents that already exist are left alone.
import { createReadStream } from 'node:fs';
import { join } from 'node:path';
import { getCliClient } from 'sanity/cli';

const client = getCliClient({ apiVersion: '2024-01-01' });

const POST_ID = 'post-certificate-of-recognition-2026';
const ALBUM_ID = 'gallery-certificate-of-recognition-2026';
const RECOGNITION_ID = 'recognition-certificate-2026';
const TITLE =
  'Spotland Community Centre Receives Certificate of Recognition from Rochdale Borough Council';
const DATE = '2026-12-01T12:00:00.000Z';

const PHOTOS = [
  {
    file: '01-group-photo-with-certificate.jpg',
    altText:
      "The Spotland Community Centre team with the Mayor of Rochdale at the Mayor's Parlour, holding the certificate",
  },
  {
    file: '02-certificate.jpg',
    altText:
      'Framed Certificate of Recognition from Rochdale Borough Council, presented to Spotland Community Centre and dated 1 December 2026',
  },
  {
    file: '03-handshake-with-mayor.jpg',
    altText: "The Mayor of Rochdale shaking hands with a guest at the Mayor's Parlour",
  },
  {
    file: '04-mayor-presenting-pin.jpg',
    altText: "The Mayor of Rochdale fixing a pin badge to a guest's jacket",
  },
  {
    file: '05-handshake-visitors-book.jpg',
    altText: 'The Mayor of Rochdale shaking hands with a guest beside the visitors book',
  },
];

const BODY = [
  "We are honoured to have received a Certificate of Recognition from Rochdale Borough Council, presented by the Mayor of Rochdale, Councillor Faisal Rana, at the Mayor's Parlour.",
  'The certificate recognises our outstanding service, community spirit and valuable contribution to the people of Spotland and the wider Rochdale borough.',
  "It was an absolute honour to be invited to the Mayor's Parlour, and a wonderful experience for everyone who attended. We would like to extend our sincere thanks to the Mayor's Office for this recognition.",
  'This is a proud moment for everyone involved, and a reflection of the hard work, dedication and commitment that goes into serving our community every day. Thank you to our volunteers, staff, partners and everyone in Spotland who makes the centre what it is.',
];

async function run() {
  const { projectId, dataset } = client.config();
  console.log(`Writing to ${projectId} / ${dataset}`);

  const images: { _type: 'image'; asset: { _type: 'reference'; _ref: string } }[] = [];
  for (const { file } of PHOTOS) {
    const path = join(process.cwd(), 'spotland-recognition', file);
    const asset = await client.assets.upload('image', createReadStream(path), { filename: file });
    images.push({ _type: 'image', asset: { _type: 'reference', _ref: asset._id } });
    console.log(`Uploaded ${file}`);
  }
  const [groupPhoto, certificate] = images;

  // Skip a document if either its draft or its published version exists
  const existing: string[] = await client.fetch('*[_id in $ids]._id', {
    ids: [POST_ID, ALBUM_ID, RECOGNITION_ID].flatMap((id) => [id, `drafts.${id}`]),
  });
  const create = async (id: string, draft: boolean, doc: { _type: string; [key: string]: unknown }) => {
    if (existing.includes(id) || existing.includes(`drafts.${id}`)) {
      console.log(`Skipped ${id} (already exists)`);
      return;
    }
    const _id = draft ? `drafts.${id}` : id;
    await client.create({ ...doc, _id });
    console.log(`Created ${_id}`);
  };

  await create(ALBUM_ID, true, {
    _type: 'gallery',
    title: 'Certificate of Recognition 2026',
    slug: { _type: 'slug', current: 'certificate-of-recognition-2026' },
    description: "Photos from our visit to the Mayor's Parlour in Rochdale.",
    coverImage: groupPhoto,
    photos: PHOTOS.map(({ altText }, i) => ({
      _type: 'photo',
      _key: `photo-${i + 1}`,
      image: images[i],
      altText,
    })),
    publishedAt: DATE,
    featured: false,
  });

  await create(POST_ID, true, {
    _type: 'post',
    title: TITLE,
    slug: { _type: 'slug', current: 'certificate-of-recognition' },
    publishedAt: DATE,
    mainImage: { ...groupPhoto, altText: PHOTOS[0].altText },
    body: BODY.map((text, i) => ({
      _type: 'block',
      _key: `block-${i + 1}`,
      style: 'normal',
      markDefs: [],
      children: [{ _type: 'span', _key: `span-${i + 1}`, text, marks: [] }],
    })),
    photoAlbum: { _type: 'reference', _ref: ALBUM_ID, _weak: true },
    featured: false,
    showAccreditationBadge: false,
  });

  await create(RECOGNITION_ID, false, {
    _type: 'recognition',
    showOnHomepage: true,
    image: { ...groupPhoto, altText: PHOTOS[0].altText },
    label: 'Community Recognition',
    headline: 'Honoured by Rochdale Borough Council',
    text: "We're proud to have received a Certificate of Recognition from the Mayor of Rochdale for our service and contribution to Spotland and the wider borough.",
    buttonText: 'Read the full story',
    buttonPost: { _type: 'reference', _ref: POST_ID, _weak: true },
    showOnAboutPage: true,
    certificateImage: { ...certificate, altText: PHOTOS[1].altText },
    certificateText:
      'Awarded a Certificate of Recognition by Rochdale Borough Council, December 2026.',
  });
}

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
