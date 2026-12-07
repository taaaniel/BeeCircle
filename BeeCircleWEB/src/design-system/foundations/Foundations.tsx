import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {
  colors,
  radius,
  spacingUnit,
  typeScale,
  type ColorSchemeName,
  type ColorTokens,
} from '../tokens';
import {
  RadiusBox,
  RadiusItem,
  RadiusRow,
  ScaleLabel,
  ScaleRow,
  SpacingBar,
  Swatch,
  SwatchGrid,
} from './Foundations.styles';

const colorLabels: Record<keyof ColorTokens, string> = {
  primary: 'Primary',
  onPrimary: 'On Primary',
  secondary: 'Secondary',
  background: 'Background',
  surface: 'Surface',
  surfaceSecondary: 'Surface Secondary',
  textPrimary: 'Text Primary',
  textSecondary: 'Text Secondary',
  border: 'Border',
  success: 'Success',
  error: 'Error',
};

/** Token palette of one color scheme (raw token values). */
export function ColorPalette({ scheme }: { scheme: ColorSchemeName }) {
  const tokens = colors[scheme];
  return (
    <SwatchGrid aria-label={`Paleta ${scheme}`}>
      {(Object.keys(colorLabels) as (keyof ColorTokens)[]).map((key) => (
        <li key={key}>
          <Swatch color={tokens[key]} />
          <Typography variant="subtitle2">{colorLabels[key]}</Typography>
          <Typography variant="caption" color="text.secondary">
            {tokens[key]}
          </Typography>
        </li>
      ))}
    </SwatchGrid>
  );
}

const typeSamples: Record<keyof typeof typeScale, string> = {
  h1: 'Dzień dobry, Janie!',
  h2: 'Szybkie działania',
  h3: 'Najbliższe wydarzenia',
  h4: 'Zebranie zarządu',
  subtitle1: 'Jan Kowalski',
  subtitle2: 'Członek koła',
  body1: 'Witamy w BeeCircle – Twoim kole pszczelarskim.',
  body2: 'Przypominamy o uregulowaniu składki za rok 2025.',
  caption: '12 stycznia 2025 · Świetlica wiejska',
  button: 'Dodaj członka',
};

export function TypographyScale() {
  return (
    <Stack spacing={2}>
      {(Object.keys(typeScale) as (keyof typeof typeScale)[]).map((key) => {
        const [size, line, weight] = typeScale[key];
        return (
          <div key={key}>
            <Typography variant={key} component="p">
              {typeSamples[key]}
            </Typography>
            <Typography variant="caption" component="p" color="text.secondary">
              {key} — {size}/{line} px, {weight}
            </Typography>
          </div>
        );
      })}
    </Stack>
  );
}

const spacingSteps = [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8];

export function SpacingScale() {
  return (
    <div>
      {spacingSteps.map((step) => (
        <ScaleRow key={step}>
          <ScaleLabel>spacing({step})</ScaleLabel>
          <SpacingBar size={step * spacingUnit} />
          <Typography variant="caption">{step * spacingUnit}px</Typography>
        </ScaleRow>
      ))}
    </div>
  );
}

export function RadiusScale() {
  return (
    <RadiusRow>
      {(Object.keys(radius) as (keyof typeof radius)[]).map((key) => (
        <RadiusItem key={key}>
          <RadiusBox radius={Math.min(radius[key], 36)} />
          <Typography variant="caption">
            {key} · {radius[key]}px
          </Typography>
        </RadiusItem>
      ))}
    </RadiusRow>
  );
}
