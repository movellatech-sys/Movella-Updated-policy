import type { Metadata } from 'next';
import FeatureGraphicStudio from '@/components/FeatureGraphicStudio';

export const metadata: Metadata = {
  title: 'Feature Graphic (1024×500) | Movella Notes | Movellatech (Private) Limited',
  description: 'Download the exact 1024×500 px Google Play feature graphic for Movella Notes.',
};

export default function FeatureGraphicPage() {
  return <FeatureGraphicStudio />;
}
