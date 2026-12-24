import { useViewer, Compatibility, ChannelPanel, Library, Screen } from '@subcult/archive-viewer';
import { useState } from 'react';
import { AccountPanel, ChatPanel, FavoriteAction, FavoriteShelf, VideoTools, useChannelChat, usePersonal, useTheater, useViewerLinks, useLibraryLayout } from './ViewerTools';
import './base.css';
import './styles.css';

function Archive() {
  const viewer = useViewer('democracy_now_vid');
  const { theater, setTheater } = useTheater();
  const [layout, setLayout] = useLibraryLayout('democracy_now_vid');
  const [savedOnly, setSavedOnly] = useState(false);
  const personal = usePersonal('democracy_now_vid');
  const chat = useChannelChat('democracy_now_vid', viewer.session, viewer.paused, personal);
  const linkError = useViewerLinks(viewer);
  return <main className={theater ? 'is-theater' : undefined}>
    <a className="skip-link" href="#library">Skip to broadcast archive</a>
    <header className="masthead"><a className="brand" href="/" aria-label="Democracy Now! archive home"><img src="/assets/democracy-now.svg" alt="Democracy Now!" /></a><div className="edition"><p>THE WAR AND PEACE REPORT</p><span>Broadcast archive</span></div><nav aria-label="Main navigation"><a href="#screen">Watch the replay</a><a href="#library">Browse broadcasts</a></nav></header>
    <div className="archive-bar"><span>INDEPENDENT NEWS. A PUBLIC RECORD.</span><span>ON DEMAND / SCHEDULED REPLAY</span></div>
    <section className="screen-layout" aria-label="Broadcast viewing"><Screen viewer={viewer}><div className="news-intro"><div className="photo"><img src="/assets/amy-goodman.png" alt="Amy Goodman reporting with a Democracy Now! microphone" /><span>DEMOCRACY NOW! / FROM THE ARCHIVE</span></div><p className="eyebrow">THE BROADCAST RECORD</p><h1>Return to the report.</h1><p className="lede">Watch a broadcast from the beginning, or join the replay already on the channel. The original date stays with every program.</p></div></Screen><ChannelPanel viewer={viewer} /></section>
    <VideoTools viewer={viewer} theater={theater} onTheater={setTheater} />
    {linkError && <p role="status">{linkError}</p>}
    <div className="library-toolbar" role="group" aria-label="Broadcast archive display"><button aria-pressed={layout === 'grid'} onClick={() => setLayout('grid')}>Grid view</button><button aria-pressed={layout === 'table'} onClick={() => setLayout('table')}>Table view</button><button aria-pressed={savedOnly} onClick={() => setSavedOnly(!savedOnly)}>{savedOnly ? 'Browse all broadcasts' : 'Show favorites'}</button></div>
    {savedOnly ? <FavoriteShelf viewer={viewer} personal={personal} layout={layout} /> : <Library viewer={viewer} heading="Broadcast archive" mark="DN!" metadataFilters layout={layout} renderActions={episode => <FavoriteAction episode={episode} personal={personal} />} />}
    <AccountPanel personal={personal} product="Democracy Now! TV" />
    <ChatPanel chat={chat} personal={personal} viewer={viewer} />
    <section className="site-notice" aria-labelledby="donate-title"><h2 id="donate-title">Support the Internet Archive</h2>
      <p>The broadcasts here stream from the Internet Archive, a nonprofit library that relies on donations. If you enjoy watching, please consider giving to the Internet Archive. Your money goes straight there, and SUBCULT gets none of it.</p>
      <p><a className="donate-link" href="https://archive.org/donate/" target="_blank" rel="noreferrer">Donate to the Internet Archive ↗</a></p></section>
    <section className="site-notice" aria-labelledby="notice-title"><h2 id="notice-title">About this archive</h2>
      <p>This is an independent archive. It isn’t made, sponsored or endorsed by Democracy Now!. The programs come from <a href="https://www.democracynow.org/">democracynow.org</a>, which licenses its original content under <a href="https://creativecommons.org/licenses/by-nc-nd/3.0/us/" rel="license">Creative Commons BY-NC-ND 3.0 US</a>: credit the source, no commercial use, no altered versions. Some work inside a program may have a separate license. The name, the logo and the photograph belong to their owners and aren’t covered by that license.</p>
      <p>For a correction or removal, write to <a href="mailto:info@subcult.tv?subject=Democracy%20Now%20archive%20correction%20or%20removal">info@subcult.tv</a> with the broadcast date and the details of your request.</p>
      <p>SUBCULT builds and hosts this archive. You can <a href="https://www.patreon.com/subcult">support SUBCULT on Patreon</a>. That money goes to SUBCULT, not to Democracy Now!, and watching is free either way.</p></section>
    <footer><strong>Democracy Now! broadcast archive</strong><span>Independent archive viewer · Video streamed from Internet Archive<br />Original reporting, dates, and source attribution retained.</span><a href="https://www.democracynow.org/" target="_blank" rel="noreferrer">Visit Democracy Now! ↗</a></footer>
  </main>;
}
export default function App() { return <Compatibility collection="democracy_now_vid"><Archive /></Compatibility>; }
