import { DevShowcaseSection } from '../components/DevShowcaseSection';
import { PageHeader } from '../components/PageHeader';
import { useShop } from '../context/useShop';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

export function AppWebDevPage() {
  const { shopInfo } = useShop();

  useDocumentMeta({
    title: `App & Web Development Services | ${shopInfo.shopName}`,
    description:
      'Custom business websites, e-commerce stores, school & coaching portals, billing software, library management systems, Android apps, and SEO optimization.',
  });

  return (
    <div className="animate-fade-up">
      <PageHeader
        badge="App & Web Development"
        title="App, Website & Business Software Development"
        subtitle="Need a fast business website, school portal, GST billing software, or Android mobile app? Explore our capabilities, featured builds, and request a free consultation."
      />
      <DevShowcaseSection compact={false} />
    </div>
  );
}
