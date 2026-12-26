import getFonts, {loadFonts, FONTS} from 'scratch-render-fonts';

loadFonts().then(() => {
  getFonts()['Sans Serif'] as string;
  getFonts.getFonts()['Sans Serif'] as string;
  FONTS['Sans Serif'] as string;
});
