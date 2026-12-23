import { css } from "styled-components";
import { colors } from "@constants";

export const linkDesigns = {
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
