import { getMenuByLocation } from '@/lib/wp-rest';
import HeaderClient from './HeaderClient';
import Megamenu from './Megamenu';

export default async function Header() {
  try {
    const menuItems = await getMenuByLocation('primary');

    const megamenus = {
      solutions: <Megamenu id={1923} />,
      resources: <Megamenu id={1939} />,
      company: <Megamenu id={1950} />,
      whyRadius: <Megamenu id={474} />,
    };

    return <HeaderClient menuItems={menuItems || []} megamenus={megamenus} />;
  } catch (error) {
    console.error('Failed to load Header menu:', error);
    return <HeaderClient menuItems={[]} megamenus={{
      solutions: null,
      resources: null,
      company: null,
      whyRadius: null
    }} />;
  }
}
