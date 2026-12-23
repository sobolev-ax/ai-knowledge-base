import styled from "styled-components";
import { colors } from "@constants";
import type { LinkDesign } from "./types";
import { linkDesigns } from "./constants";

export const LinkRoot = styled.a<{ $design: LinkDesign }>`
  display: inline-flex;
  color: inherit;
  font: inherit;
  text-decoration: none;
  transition: color 150ms ease;

  ${({ $design }) => linkDesigns[$design]}

  &:focus-visible {
    outline: 3px solid ${colors.focus};
    outline-offset: 2px;
  }
`;
