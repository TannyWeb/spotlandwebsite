import { defineType, defineField } from 'sanity';

const altTextField = defineField({
  name: 'altText',
  title: 'Alt Text (Accessibility)',
  type: 'string',
  description: 'Describe the image for people who cannot see it',
  validation: (Rule) => Rule.required().error('Alt text is required for accessibility'),
});

export const recognitionSchema = defineType({
  name: 'recognition',
  title: 'Recognition',
  type: 'document',
  groups: [
    { name: 'homepage', title: 'Homepage Section', default: true },
    { name: 'about', title: 'About Page Section' },
  ],
  fields: [
    defineField({
      name: 'showOnHomepage',
      title: 'Show on Homepage',
      type: 'boolean',
      group: 'homepage',
      description: 'If more than one is switched on, the newest one is shown',
      initialValue: true,
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      group: 'homepage',
      validation: (Rule) => Rule.required(),
      fields: [altTextField],
    }),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      group: 'homepage',
      description: 'Small text above the headline',
    }),
    defineField({
      name: 'headline',
      title: 'Headline',
      type: 'string',
      group: 'homepage',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'text',
      title: 'Text',
      type: 'text',
      rows: 4,
      group: 'homepage',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'buttonText',
      title: 'Button Text',
      type: 'string',
      group: 'homepage',
      initialValue: 'Read the full story',
    }),
    defineField({
      name: 'buttonPost',
      title: 'Button Link',
      type: 'reference',
      to: [{ type: 'post' }],
      weak: true,
      group: 'homepage',
      description: 'The post the button opens. The button is hidden until that post is published.',
    }),
    defineField({
      name: 'showOnAboutPage',
      title: 'Show on About Page',
      type: 'boolean',
      group: 'about',
      description: 'If more than one is switched on, the newest one is shown',
      initialValue: true,
    }),
    defineField({
      name: 'certificateImage',
      title: 'Certificate Image',
      type: 'image',
      group: 'about',
      description: 'Visitors can click this to see it larger',
      fields: [altTextField],
    }),
    defineField({
      name: 'certificateText',
      title: 'Certificate Text',
      type: 'string',
      group: 'about',
      description: 'One short line shown next to the certificate',
    }),
  ],
  preview: {
    select: { title: 'headline', subtitle: 'label', media: 'image' },
  },
});
