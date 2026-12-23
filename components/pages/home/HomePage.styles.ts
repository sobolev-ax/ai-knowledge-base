import Link from "next/link";
import styled from "styled-components";
import { colors, fontSizes, fontWeights } from "@constants";

export const HomeLink = styled(Link)`
  color: ${colors.mutedText};
  font-size: ${fontSizes.small};
  font-weight: ${fontWeights.semibold};
  text-decoration: underline;
  text-decoration-color: #e7e5dc;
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
    color: #b2b9ae;
    text-decoration-color: #41483f;

    &:hover {
      color: #edf0e9;
    }

    &:focus-visible {
      outline-color: #edf0e9;
    }
  }
`;
