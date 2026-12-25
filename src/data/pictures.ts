import type {Locale} from '../i18n/routing';
import edgesimpyEnDark from '../images/portfolio/edgesimpy-web.png';
import edgesimpyEnLight from '../images/portfolio/edgesimpy-web-en-light.png';
import edgesimpyEsDark from '../images/portfolio/edgesimpy-web-es-dark.png';
import edgesimpyEsLight from '../images/portfolio/edgesimpy-web-es-light.png';
import edgesimpyPtDark from '../images/portfolio/edgesimpy-web-pt-BR-dark.png';
import edgesimpyPtLight from '../images/portfolio/edgesimpy-web-pt-BR-light.png';
import financesEnDark from '../images/portfolio/finances-manager.png';
import financesEnLight from '../images/portfolio/finances-manager-en-light.png';
import financesEsDark from '../images/portfolio/finances-manager-es-dark.png';
import financesEsLight from '../images/portfolio/finances-manager-es-light.png';
import financesPtDark from '../images/portfolio/finances-manager-pt-BR-dark.png';
import financesPtLight from '../images/portfolio/finances-manager-pt-BR-light.png';
import gestaoEnDark from '../images/portfolio/gestao.png';
import gestaoEnLight from '../images/portfolio/gestao-en-light.png';
import gestaoEsDark from '../images/portfolio/gestao-es-dark.png';
import gestaoEsLight from '../images/portfolio/gestao-es-light.png';
import gestaoPtDark from '../images/portfolio/gestao-pt-BR-dark.png';
import gestaoPtLight from '../images/portfolio/gestao-pt-BR-light.png';
import ghvizEnDark from '../images/portfolio/github-visualization.png';
import ghvizEnLight from '../images/portfolio/github-visualization-en-light.png';
import ghvizEsDark from '../images/portfolio/github-visualization-es-dark.png';
import ghvizEsLight from '../images/portfolio/github-visualization-es-light.png';
import ghvizPtDark from '../images/portfolio/github-visualization-pt-BR-dark.png';
import ghvizPtLight from '../images/portfolio/github-visualization-pt-BR-light.png';
import type {ProjectId, ProjectPicture} from './types';

/**
 * Each app as the visitor sees it: in the language and the mode of this website. The people and the numbers in them are
 * made up. The dark ones in English have no suffix, as the README of the GitHub profile links to them.
 */
export const pictures: Record<ProjectId, Record<Locale, ProjectPicture>> = {
  gestao: {
    en: {light: gestaoEnLight, dark: gestaoEnDark},
    'pt-BR': {light: gestaoPtLight, dark: gestaoPtDark},
    es: {light: gestaoEsLight, dark: gestaoEsDark},
  },
  edgesimpy: {
    en: {light: edgesimpyEnLight, dark: edgesimpyEnDark},
    'pt-BR': {light: edgesimpyPtLight, dark: edgesimpyPtDark},
    es: {light: edgesimpyEsLight, dark: edgesimpyEsDark},
  },
  finances: {
    en: {light: financesEnLight, dark: financesEnDark},
    'pt-BR': {light: financesPtLight, dark: financesPtDark},
    es: {light: financesEsLight, dark: financesEsDark},
  },
  ghviz: {
    en: {light: ghvizEnLight, dark: ghvizEnDark},
    'pt-BR': {light: ghvizPtLight, dark: ghvizPtDark},
    es: {light: ghvizEsLight, dark: ghvizEsDark},
  },
};
