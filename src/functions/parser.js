import parse, { domToReact } from "html-react-parser";
import Link from "next/link";
import { Link as MUILink } from "@mui/material";

const internal = (href = "") => href.startsWith("/");

const safeHref = (href = "") => {
  const value = String(href).trim();
  if (!value) return null;
  if (/^(javascript|data|vbscript):/i.test(value)) return null;
  return value;
};

export default function parseHtml(html = "") {
  if (typeof html !== "string" || !html.trim()) return null;

  return parse(html, {
    replace: (node) => {
      if (node.type === "tag" && node.name === "a") {
        const href = safeHref(node.attribs?.href);
        if (!href) return <>{domToReact(node.children)}</>;
        if (internal(href)) return <Link href={href}>{domToReact(node.children)}</Link>;
        return (
          <MUILink href={href} target="_blank" rel="noopener noreferrer">
            {domToReact(node.children)}
          </MUILink>
        );
      }
    },
  });
}