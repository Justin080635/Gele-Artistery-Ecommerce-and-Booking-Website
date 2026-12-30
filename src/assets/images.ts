import academyFlyerImg from './images/academy_flyer_1784637074409.jpg';
import geleByHimImg from './images/gele_by_him_1784695959540.jpg';
import tutorAndModelsImg from './images/tutor_and_models_1784637118947.jpg';
import tutorTeachingBlueImg from './images/tutor_teaching_blue_1784637098304.jpg';
import tutorTeachingGreenImg from './images/tutor_teaching_green_1784637134935.jpg';

export const LOCAL_IMAGES = {
  academyFlyer: academyFlyerImg,
  geleByHim: geleByHimImg,
  tutorAndModels: tutorAndModelsImg,
  tutorTeachingBlue: tutorTeachingBlueImg,
  tutorTeachingGreen: tutorTeachingGreenImg,
} as const;

const LEGACY_ASSET_MAP: Record<string, string> = {
  '/src/assets/images/academy_flyer_1784637074409.jpg': academyFlyerImg,
  '/src/assets/images/gele_by_him_1784695959540.jpg': geleByHimImg,
  '/src/assets/images/tutor_and_models_1784637118947.jpg': tutorAndModelsImg,
  '/src/assets/images/tutor_teaching_blue_1784637098304.jpg': tutorTeachingBlueImg,
  '/src/assets/images/tutor_teaching_green_1784637134935.jpg': tutorTeachingGreenImg,
};

/**
 * Maps legacy '/src/assets/images/...' paths (including URLs previously saved
 * in localStorage or Firestore) to Vite-bundled asset URLs for production hosts.
 */
export function resolveAssetUrl(url?: string): string | undefined {
  if (!url) return url;
  return LEGACY_ASSET_MAP[url] ?? url;
}
