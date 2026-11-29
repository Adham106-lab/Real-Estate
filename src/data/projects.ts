import type { L, SourceTag, ThemeName } from './types';

export type SectionId = 'overview' | 'gallery' | 'floor-plans' | 'commercial' | 'medical' | 'video' | 'facilities' | 'location' | 'enquire';

export interface GalleryImage { src: string; alt: L }
export interface FloorPlan { id: string; label: L; imageSrc?: string; pdfSrc?: string }
export interface UnitType { id: string; label: L; areaRange?: string; note?: L }
export interface Facility { id: string; icon: 'car' | 'shield' | 'elevator' | 'reception' | 'power' | 'accessibility'; label: L }

export interface Project {
  slug: 'golden-era-plaza' | 'era-plaza';
  theme: ThemeName;
  sourceTag: SourceTag;
  name: L;
  city: L;
  tagline: L;
  overview: { summary: L; highlights: L[]; status?: L };
  gallery: GalleryImage[];
  floorPlans: FloorPlan[];
  commercial: UnitType[];
  medical: UnitType[];
  video: { youtubeId?: string; mp4Src?: string; posterSrc?: string };
  facilities: Facility[];
  location: { address: L; mapEmbedUrl?: string; lat?: number; lng?: number; advantages: L[] };
}

// Facilities below are generic mixed-use placeholders — confirm with client.
const commonFacilities: Facility[] = [
  { id: 'parking', icon: 'car', label: { ar: 'مواقف سيارات', en: 'Parking' } },
  { id: 'security', icon: 'shield', label: { ar: 'أمن وحراسة على مدار الساعة', en: '24/7 security' } },
  { id: 'elevators', icon: 'elevator', label: { ar: 'مصاعد حديثة', en: 'Modern elevators' } },
  { id: 'reception', icon: 'reception', label: { ar: 'استقبال وخدمة العملاء', en: 'Reception & client service' } },
];

export const projects: Project[] = [
  {
    slug: 'golden-era-plaza',
    theme: 'corporate',
    sourceTag: 'golden-era-plaza',
    name: { ar: 'جولدن إيرا بلازا', en: 'Golden Era Plaza' },
    city: { ar: 'القاهرة الجديدة', en: 'New Cairo' },
    tagline: { ar: 'وجهة متعددة الاستخدامات في القاهرة الجديدة', en: 'A mixed-use destination in New Cairo' },
    overview: {
      summary: {
        ar: 'أحد مشروعاتنا الأولى في القاهرة الجديدة، وجهة تجمع بين الأنشطة التجارية والإدارية والطبية ضمن بيئة مدروسة تتوازن فيها الوظيفة مع متطلبات السوق واحتياجات المستخدمين.',
        en: 'One of our first projects, in New Cairo: a destination that brings together commercial, administrative and medical activity in a considered environment where function is balanced with market demand and user needs.',
      },
      highlights: [
        { ar: 'أنشطة تجارية وإدارية وطبية', en: 'Commercial, administrative and medical uses' },
        { ar: 'تصميم يراعي طبيعة الموقع والسوق', en: 'Designed around its site and market' },
      ],
    },
    gallery: [], floorPlans: [], commercial: [], medical: [], video: {},
    facilities: commonFacilities,
    location: { address: { ar: 'القاهرة الجديدة، القاهرة، مصر', en: 'New Cairo, Cairo, Egypt' }, advantages: [] },
  },
  {
    slug: 'era-plaza',
    theme: 'era-plaza',
    sourceTag: 'era-plaza',
    name: { ar: 'إيرا بلازا', en: 'Era Plaza' },
    city: { ar: 'حدائق أكتوبر', en: 'October Gardens' },
    tagline: { ar: 'وجهة متعددة الاستخدامات في حدائق أكتوبر', en: 'A mixed-use destination in October Gardens' },
    overview: {
      summary: {
        ar: 'وجهة في حدائق أكتوبر لها هويتها الخاصة وتوجهها الذي يستجيب لطبيعة موقعها وسوقها، تجمع بين الأنشطة التجارية والإدارية والطبية.',
        en: 'A destination in October Gardens with its own identity and direction, responding to its location and market and combining commercial, administrative and medical activity.',
      },
      highlights: [
        { ar: 'أنشطة تجارية وإدارية وطبية', en: 'Commercial, administrative and medical uses' },
        { ar: 'هوية مستقلة ضمن إطار مؤسسي واحد', en: 'A distinct identity within one institutional framework' },
      ],
    },
    gallery: [], floorPlans: [], commercial: [], medical: [], video: {},
    facilities: commonFacilities,
    location: { address: { ar: 'حدائق أكتوبر، الجيزة، مصر', en: 'October Gardens, Giza, Egypt' }, advantages: [] },
  },
];

export const getProject = (slug?: string) => projects.find((p) => p.slug === slug);

export const projectSections: { id: SectionId; label: L }[] = [
  { id: 'overview', label: { ar: 'نظرة عامة', en: 'Overview' } },
  { id: 'gallery', label: { ar: 'المعرض', en: 'Gallery' } },
  { id: 'floor-plans', label: { ar: 'المخططات', en: 'Floor plans' } },
  { id: 'commercial', label: { ar: 'الوحدات التجارية', en: 'Commercial' } },
  { id: 'medical', label: { ar: 'الوحدات الطبية', en: 'Medical' } },
  { id: 'video', label: { ar: 'الفيديو', en: 'Video' } },
  { id: 'facilities', label: { ar: 'المرافق والخدمات', en: 'Facilities & amenities' } },
  { id: 'location', label: { ar: 'الموقع', en: 'Location' } },
  { id: 'enquire', label: { ar: 'استفسر', en: 'Enquire' } },
];
