export const pageLayoutBodyStoryArgs = { children: null };

export const pageLayoutBodyStoryContent = {
  standard: {
    title: "Standard layout",
    description: "Existing single-column content layout.",
  },
  threeColumns: {
    aside: "Contents",
    title: "Main content",
    description: "Wider central column.",
    chat: "Chat",
  },
  whiteBackground: "White background",
};

export const pageLayoutBodyStoryTitles = {
  standard: "Standard layout",
  threeColumns: "Main content",
  whiteBackground: "White background",
};

export const pageLayoutBodyStoryProps = {
  threeColumns: {
    design: "three-columns" as const,
    aside: { placement: "aside" as const, background: "gray" as const },
    center: { placement: "center" as const, background: "white" as const },
  },
  whiteBackground: "white" as const,
};
