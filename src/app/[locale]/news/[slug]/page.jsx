import NewsPost, { generateMetadata } from "../../(sections)/NewsPost/NewsPost";

export { generateMetadata };

export default async function NovostPage(props) {
  return <NewsPost params={props.params} backHref="../news" backLabel="News" />;
}
