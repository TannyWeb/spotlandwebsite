// Export all schemas for Sanity Studio
import { serviceSchema } from './service';
import { navigationSchema } from './navigation';
import { postSchema } from './post';
import { teamMemberSchema } from './teamMember';
import { partnerSchema } from './partner';
import { aboutPageSchema } from './aboutPage';
import { gallerySchema } from './gallery';
import { impactReportSchema } from './impactReport';
import { recognitionSchema } from './recognition';

export const schemaTypes = [
  serviceSchema,
  navigationSchema,
  postSchema,
  teamMemberSchema,
  partnerSchema,
  aboutPageSchema,
  gallerySchema,
  impactReportSchema,
  recognitionSchema,
];

