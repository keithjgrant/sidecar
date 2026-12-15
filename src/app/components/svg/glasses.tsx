import Collins from './Collins';
import Coupe from './Coupe';
import Flute from './Flute';
import MartiniGlass from './MartiniGlass';
import RocksGlass from './RocksGlass';
import Snifter from './Snifter';
import WineGlass from './WineGlass';

const glasses = {
  collins: Collins,
  coupe: Coupe,
  flute: Flute,
  martini: MartiniGlass,
  rocks: RocksGlass,
  snifter: Snifter,
  wine: WineGlass,
};
export default glasses;

export function getGlassSvg(glass: string) {
  const GlassSvg = glasses[glass as keyof typeof glasses] || glasses.rocks;

  return GlassSvg;
}
