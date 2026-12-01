import NewsPost, { generateMetadata } from "../../(sections)/NewsPost/NewsPost";

export { generateMetadata };

export default async function NewsArticlePage(props) {
  return <NewsPost params={props.params} backHref="../novosti" backLabel="Novosti" />;
}
