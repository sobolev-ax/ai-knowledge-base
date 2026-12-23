import styled, { css } from "styled-components";
import { colors } from "@constants";
import type { LinkDesign } from "./Link";

const designs = {
  header: css`
    color: ${colors.text};
    text-decoration: none;

    &:hover {
      color: ${colors.primaryHover};
    }

    &:active {
      color: ${colors.primary};
    }
  `,
  footer: css`
    color: ${colors.mutedText};
    text-decoration: underline;
    text-underline-offset: 0.2em;

    &:hover {
      color: ${colors.primaryHover};
    }

    &:active {
      color: ${colors.primary};
    }
  `,
  primary: css`
    color: ${colors.primary};
    text-decoration: underline;
    text-underline-offset: 0.2em;

    &:hover {
      color: ${colors.primaryHover};
      text-decoration-thickness: 2px;
    }

    &:active {
      color: ${colors.text};
    }
  `,
  unstyled: css`
    color: inherit;
    text-decoration: none;

    &:hover {
      color: inherit;
    }

    &:active {
      color: inherit;
    }
  `,
};

export const LinkRoot = styled.a<{ $design: LinkDesign }>`
  display: inline-flex;
  color: inherit;
  font: inherit;
  text-decoration: none;
  transition: color 150ms ease;

  ${({ $design }) => designs[$design]}

  &:focus-visible {
    outline: 3px solid ${colors.focus};
    outline-offset: 2px;
  }
`;
