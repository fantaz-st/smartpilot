import site from "@/settings/site";
import { wpFetchAllMenuItems } from "@/lib/wpFetchAllMenuItems";
import createDataTree from "@/functions/createDataTree";
import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";
import { i18n } from "@/settings/i18n";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!i18n.locales.includes(locale)) return {};

  return {
    alternates: {
      languages: {
        hr: "/hr",
        en: "/en",
      },
    },
  };
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params;
  if (!i18n.locales.includes(locale)) return notFound();

  const menuName = site.menu?.[locale] || site.menu?.hr || site.menu;

  const flat = await wpFetchAllMenuItems(menuName);
  const menuItems = createDataTree(flat);

  return (
    <div className="layout">
      <Header menuItems={menuItems} locale={locale} />

      <main className="content">{children}</main>

      <Footer menuItems={menuItems} locale={locale} />
    </div>
  );
}
