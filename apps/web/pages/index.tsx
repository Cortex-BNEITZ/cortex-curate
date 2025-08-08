import Head from "next/head";
import { APP_NAME, TAGLINE, DESCRIPTION } from "@cortex/curate-shared/src/branding";

export default function Home() {
  return (
    <>
      <Head>
        <title>{APP_NAME}</title>
        <meta name="description" content={DESCRIPTION} />
      </Head>
      <main style={{ fontFamily: "system-ui, -apple-system, Segoe UI, Roboto", padding: 32 }}>
        <h1 style={{ margin: 0 }}>{APP_NAME}</h1>
        <p style={{ opacity: 0.8 }}>{TAGLINE}</p>
        <p>
          Cortex Curate removes the friction between research and insight. Capture pages, PDFs, and YouTube videos
          with one click, auto-clean the content, de-dupe, tag, and sync to Google Drive—then jump straight into
          NotebookLM with the right sources attached.
        </p>
      </main>
    </>
  );
}
