import Link from "next/link";
import styled from "styled-components";
import { colors, fontSizes, fontWeights } from "@constants";

export const HomeLink = styled(Link)`
  color: ${colors.mutedText};
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.semibold};
  text-decoration: underline;
  text-decoration-color: #cbd5e1;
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
    color: #cbd5e1;
    text-decoration-color: #334155;

    &:hover {
      color: #f8fafc;
    }

    &:focus-visible {
      outline-color: #f8fafc;
    }
  }
`;
