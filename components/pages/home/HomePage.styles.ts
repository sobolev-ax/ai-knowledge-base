import Link from "next/link";
import styled from "styled-components";
import { colors, fontSizes, fontWeights } from "@constants";

export const HomeLink = styled(Link)`
  color: ${colors.mutedText};
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.semibold};
  text-decoration: underline;
  text-decoration-color: ${colors.secondaryBorder};
  text-underline-offset: 4px;
  transition: color 150ms ease;

  &:hover {
    color: ${colors.text};
  }

  &:focus-visible {
    border-radius: 2px;
    outline: 2px solid ${colors.text};
    outline-offset: 4px;
  }

  [data-theme="dark"] & {
    color: ${colors.darkTextMuted};
    text-decoration-color: ${colors.darkSurfaceElevated};

    &:hover {
      color: ${colors.darkTextStrong};
    }

    &:focus-visible {
      outline-color: ${colors.darkTextStrong};
    }
  }
`;
