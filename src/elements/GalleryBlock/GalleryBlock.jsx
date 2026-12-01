"use client";

import { useId } from "react";
import { Box } from "@mui/material";
import BlockRenderer from "@/components/BlockRenderer/BlockRenderer";
import classes from "./GalleryBlock.module.css";

export default function GalleryBlock({ block }) {
  const generatedId = useId().replace(/:/g, "");
  const images = block?.innerBlocks || [];
  if (!images.length) return null;

  const columns = Math.min(Math.max(Number(block.attributes?.columns) || 3, 1), 6);
  const galleryGroup = `wp-gallery-${block.clientId || generatedId}`;

  return (
    <Box
      className={classes.gallery}
      style={{ "--gallery-columns": columns }}
      aria-label={block.attributes?.ariaLabel || "Image gallery"}
    >
      {images.map((image, index) => (
        <BlockRenderer
          key={image?.clientId || index}
          block={image}
          galleryGroup={galleryGroup}
        />
      ))}
    </Box>
  );
}
