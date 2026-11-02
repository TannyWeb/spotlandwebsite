import { defineType, defineField } from 'sanity';

export const impactReportSchema = defineType({
  name: 'impactReport',
  title: 'Impact Report',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Heading',
      type: 'string',
      initialValue: 'Our Community Impact',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'period',
      title: 'Year',
      type: 'string',
      description: 'For example: 2025/2026',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'highlights',
      title: 'Key Figures',
      type: 'array',
      description: 'The main numbers, shown as large text next to the infographic (up to 4)',
      validation: (Rule) => Rule.max(4),
      of: [
        {
          type: 'object',
          name: 'highlight',
          fields: [
            defineField({
              name: 'value',
              title: 'Number',
              type: 'string',
              description: 'For example: 1,843 or 72%',
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: 'label',
              title: 'What it means',
              type: 'string',
              description: 'For example: people supported through our services',
              validation: (Rule) => Rule.required(),
            }),
          ],
          preview: {
            select: { title: 'value', subtitle: 'label' },
          },
        },
      ],
    }),
    defineField({
      name: 'infographic',
      title: 'Infographic Image',
      type: 'image',
      validation: (Rule) => Rule.required(),
      fields: [
        defineField({
          name: 'altText',
          title: 'Alt Text (Accessibility)',
          type: 'text',
          rows: 4,
          description:
            'Describe the main facts in the image for people who cannot see it. Include the key numbers.',
          validation: (Rule) => Rule.required().error('Alt text is required for accessibility'),
        }),
      ],
    }),
    defineField({
      name: 'showOnHomepage',
      title: 'Show on Homepage',
      type: 'boolean',
      description: 'If more than one report is switched on, the newest one is shown',
      initialValue: true,
    }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'period', media: 'infographic' },
  },
});
