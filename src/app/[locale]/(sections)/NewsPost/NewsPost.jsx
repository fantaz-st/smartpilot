import { wpFetch } from "@/lib/wpFetch";
import { POST_BY_SLUG } from "@/lib/queries";
import { notFound } from "next/navigation";
import { Box, Container, Typography } from "@mui/material";
import BlockRenderer from "@/components/BlockRenderer/BlockRenderer";
import Image from "next/image";
import classes from "./NewsPost.module.css";
import { wpLangFromLocale } from "@/lib/lang";
import safeParseBlocks from "@/functions/safeParseBlocks";
import { isWordPressImageUrl } from "@/lib/isWordPressImageUrl";

export const revalidate = 300;

export async function generateMetadata({ params }) {
  const { slug, locale } = await params;
  const data = await wpFetch(POST_BY_SLUG, { slug, lang: wpLangFromLocale(locale) });
  const post = data?.posts?.nodes?.[0];
  if (!post) return {};

  const image = post.featuredImage?.node?.sourceUrl;
  const segment = locale === "hr" ? "novosti" : "news";

  return {
    title: post.title,
    alternates: {
      canonical: `/${locale}/${segment}/${post.slug}/`,
    },
    openGraph: {
      title: post.title,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.modified,
      locale,
      images: image ? [image] : [],
    },
  };
}

export default async function NewsPost({ params, backHref, backLabel }) {
  const { slug, locale } = await params;

  const data = await wpFetch(POST_BY_SLUG, { slug, lang: wpLangFromLocale(locale) });
  const p = data?.posts?.nodes?.[0];
  if (!p) return notFound();

  const blocks = safeParseBlocks(p.blocks);

  return (
    <Container className={classes.container}>
      <div className={classes.top}>
        <a href={backHref} className={classes.back}>
          ← {backLabel}
        </a>

        {/* {p.date ? <div className={classes.date}>{fmtDate(p.date)}</div> : null} */}
      </div>

      <Typography variant="h2" className={classes.title} data-aos="fade-up">
        {p.title}
      </Typography>

      {p.featuredImage?.node?.sourceUrl ? (
        <Box
          component="a"
          href={p.featuredImage.node.sourceUrl}
          data-fancybox={`post-${p.slug}`}
          data-caption={p.featuredImage.node.altText || p.title}
          className={classes.hero}
          data-aos="fade-up"
          data-aos-delay="150"
        >
          <Image
            src={p.featuredImage.node.sourceUrl}
            alt={p.featuredImage.node.altText || p.title}
            fill
            unoptimized={isWordPressImageUrl(p.featuredImage.node.sourceUrl)}
            sizes="(min-width: 1200px) 1100px, 92vw"
            className={classes.heroImg}
            priority
          />
        </Box>
      ) : null}

      <div className={classes.content} data-aos="fade-up" data-aos-delay={p.featuredImage ? "220" : "120"}>
        {blocks.map((block, i) => (
          <BlockRenderer block={block} key={block?.clientId || i} />
        ))}
      </div>
    </Container>
  );
}
